CREATE TABLE IF NOT EXISTS enquiries(
 id TEXT PRIMARY KEY, created INTEGER NOT NULL, sender TEXT NOT NULL,
 fingerprint TEXT NOT NULL, payload TEXT, delivered INTEGER);
CREATE INDEX IF NOT EXISTS expiry ON enquiries(created);
CREATE INDEX IF NOT EXISTS dupe ON enquiries(fingerprint,created);
CREATE INDEX IF NOT EXISTS throttle ON enquiries(sender,created);
