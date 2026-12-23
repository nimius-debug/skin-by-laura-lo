-- One Square order can belong to two clients (a person with two Square
-- customer records has the same orders under both). client_orders was keyed by
-- order_id alone, so saving the second client's orders failed every time and
-- the purchase refresh retried that client on every cron run.
--
-- Orders become per client (client_id, order_id). An order's lines stay keyed
-- by (order_id, line_uid) and are shared; they no longer reference
-- client_orders, since order_id there is not unique any more. SQLite can't
-- change a primary key in place, so both tables are rebuilt with their rows.
CREATE TABLE client_orders_new (
  order_id TEXT NOT NULL,
  client_id TEXT NOT NULL REFERENCES clients(id),
  ordered_at TEXT NOT NULL,
  total_cents INTEGER NOT NULL DEFAULT 0,
  tip_cents INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (client_id, order_id)
);
INSERT INTO client_orders_new (order_id, client_id, ordered_at, total_cents, tip_cents)
  SELECT order_id, client_id, ordered_at, total_cents, tip_cents FROM client_orders;

CREATE TABLE client_order_lines_new (
  order_id TEXT NOT NULL,
  line_uid TEXT NOT NULL,
  catalog_object_id TEXT,
  name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  total_cents INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (order_id, line_uid)
);
INSERT INTO client_order_lines_new (order_id, line_uid, catalog_object_id, name, quantity, total_cents)
  SELECT order_id, line_uid, catalog_object_id, name, quantity, total_cents FROM client_order_lines;

DROP TABLE client_order_lines;
DROP TABLE client_orders;
ALTER TABLE client_orders_new RENAME TO client_orders;
ALTER TABLE client_order_lines_new RENAME TO client_order_lines;
CREATE INDEX IF NOT EXISTS client_orders_by_client ON client_orders (client_id, ordered_at);
CREATE INDEX IF NOT EXISTS client_orders_by_order ON client_orders (order_id);
