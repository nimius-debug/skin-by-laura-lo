// One Square order can belong to two clients (a person with two Square
// customer records). Saving the second client's orders used to fail on
// client_orders' primary key, every cron run. This runs the real migrations on
// a real SQLite database, through a small stand-in for D1.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { getStoredOrders, replaceStoredOrders } from "../src/admin/db.js";

function d1(sqlite) {
  const statement = (sql, args = []) => ({
    sql, args,
    bind: (...values) => statement(sql, values),
    first: async () => sqlite.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
    run: async () => sqlite.prepare(sql).run(...args),
  });
  return {
    prepare: (sql) => statement(sql),
    // D1 runs a batch as one transaction.
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        for (const s of statements) sqlite.prepare(s.sql).run(...s.args);
        sqlite.exec("COMMIT");
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

function database(migrations) {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON");
  for (const file of migrations) sqlite.exec(readFileSync(new URL(`../migrations/${file}`, import.meta.url), "utf8"));
  sqlite.exec("INSERT INTO clients (id, name, square_customer_id) VALUES ('cA', 'Client A', 'SQ_A'), ('cB', 'Client B', 'SQ_B')");
  return { sqlite, env: { CLIENT_NOTES_DB: d1(sqlite) } };
}

const order = (id, createdAt, lines) => ({
  id, createdAt, totalCents: 1000, tipCents: 0,
  lines: lines.map((uid) => ({ uid, catalogObjectId: `V_${uid}`, name: `Item ${uid}`, quantity: 1, totalCents: 500 })),
});
const shared = order("SHARED", "2026-12-20T19:41:34Z", ["l1", "l2"]);
const onlyA = order("ONLY_A", "2026-11-01T10:00:00Z", ["l3"]);
const onlyB = order("ONLY_B", "2026-10-01T10:00:00Z", ["l4"]);
const migrations = ["0001_client_notes.sql", "0004_client_purchases.sql"];

const quiet = async (fn) => {
  const original = console.error;
  const logged = [];
  console.error = (...args) => logged.push(args.join(" "));
  try { await fn(); } finally { console.error = original; }
  return logged;
};

// ------------------------------------------------------ before migration 0014
{
  const { env } = database(migrations);
  await replaceStoredOrders(env, "cA", [shared, onlyA]);
  const logged = await quiet(() => replaceStoredOrders(env, "cB", [shared, onlyB]));
  assert.match(logged.join("\n"), /UNIQUE constraint failed: client_orders\.order_id/, "the old schema can't hold a shared order");
  assert.equal(await getStoredOrders(env, "cB"), null, "so the second client never syncs");
  assert.equal((await getStoredOrders(env, "cA")).orders.length, 2, "and the first client is untouched");
  console.log("PASS  without 0014, a shared order fails the second client's save (the bug, reproduced)");
}

// ------------------------------------------------------- after migration 0014
{
  const { sqlite, env } = database(migrations);
  await replaceStoredOrders(env, "cA", [shared, onlyA]);
  sqlite.exec(readFileSync(new URL("../migrations/0014_shared_client_orders.sql", import.meta.url), "utf8"));
  assert.deepEqual((await getStoredOrders(env, "cA")).orders.map((o) => [o.id, o.lines.length]), [["SHARED", 2], ["ONLY_A", 1]],
    "the migration keeps the orders and lines already stored");

  const logged = await quiet(() => replaceStoredOrders(env, "cB", [shared, onlyB]));
  assert.deepEqual(logged, [], "the second client's save succeeds");
  const b = await getStoredOrders(env, "cB");
  assert.deepEqual(b.orders.map((o) => [o.id, o.lines.map((l) => l.uid)]), [["SHARED", ["l1", "l2"]], ["ONLY_B", ["l4"]]]);
  const a = await getStoredOrders(env, "cA");
  assert.deepEqual(a.orders.map((o) => [o.id, o.lines.length]), [["SHARED", 2], ["ONLY_A", 1]], "the first client still has the shared order");
  console.log("PASS  with 0014, both clients keep the shared order and its lines");

  // Refreshing one client must not take the shared lines from the other.
  await replaceStoredOrders(env, "cA", [onlyA]);
  assert.deepEqual((await getStoredOrders(env, "cB")).orders.find((o) => o.id === "SHARED").lines.length, 2);
  await replaceStoredOrders(env, "cB", [onlyB]);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM client_order_lines WHERE order_id = 'SHARED'").get().n, 0,
    "lines of an order no client holds any more are removed");
  console.log("PASS  a shared order's lines stay while any client holds it, and go when none does");

  // The same order twice in one Square answer is saved once.
  const logged2 = await quiet(() => replaceStoredOrders(env, "cA", [onlyA, onlyA]));
  assert.deepEqual(logged2, []);
  assert.equal((await getStoredOrders(env, "cA")).orders.length, 1);
  console.log("PASS  an order repeated in one answer from Square is saved once");
}

// --------------------------------- the new code still works before 0014 runs
{
  const { env } = database(migrations);
  const logged = await quiet(() => replaceStoredOrders(env, "cA", [shared, onlyA]));
  assert.deepEqual(logged, []);
  await quiet(() => replaceStoredOrders(env, "cA", [shared, onlyA]));
  assert.equal((await getStoredOrders(env, "cA")).orders.length, 2, "re-saving a client works on the old schema");
  console.log("PASS  the new code works on the old schema, so it can ship before the migration runs");
}

console.log("\nAll shared-order checks passed.");
