import Database from "better-sqlite3";

/**
 * SQLite persistence for user progress, attempts and the SRS queue.
 * Single-user (device-scoped) for now; the schema keeps a user_id column
 * so multi-user is a query change, not a migration.
 */
export interface ProgressRow {
  exerciseId: string;
  correctCount: number;
  attemptCount: number;
}

export function createDb(dbPath: string): Database.Database {
  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS state (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS exercise_attempts (
      user_id TEXT NOT NULL DEFAULT 'local',
      exercise_id TEXT NOT NULL,
      attempt_count INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, exercise_id)
    );
    CREATE TABLE IF NOT EXISTS lesson_progress (
      user_id TEXT NOT NULL DEFAULT 'local',
      lesson_id TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      best_score INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, lesson_id)
    );
    CREATE TABLE IF NOT EXISTS review_queue (
      user_id TEXT NOT NULL DEFAULT 'local',
      concept TEXT NOT NULL,
      level INTEGER NOT NULL DEFAULT 0,
      due_at TEXT NOT NULL,
      PRIMARY KEY (user_id, concept)
    );
  `);
  return db;
}

export type Db = Database.Database;
