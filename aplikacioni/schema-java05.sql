-- Run after schema.sql. Indexes support owner and pending-request lookups.
CREATE INDEX IF NOT EXISTS udhetimet_shofer_idx ON udhetimet(shofer_id);
CREATE INDEX IF NOT EXISTS kerkesat_udhetar_idx ON kerkesat(udhetar_id);
CREATE INDEX IF NOT EXISTS njoftimet_user_idx ON njoftimet(user_id);
