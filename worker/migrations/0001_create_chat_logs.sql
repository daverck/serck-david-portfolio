CREATE TABLE IF NOT EXISTS chat_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  origin TEXT NOT NULL,
  question TEXT NOT NULL,
  reply TEXT,
  model TEXT,
  status INTEGER NOT NULL,
  history_length INTEGER NOT NULL DEFAULT 0,
  latency_ms INTEGER,
  country TEXT
);

CREATE INDEX IF NOT EXISTS idx_chat_logs_created_at ON chat_logs (created_at DESC);
