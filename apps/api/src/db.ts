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
  try {
    prepare(db);
  } catch (error) {
    // An open file could not be replaced.
    db.close();
    throw error;
  }
  return db;
}

function prepare(db: Database.Database): void {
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
    CREATE TABLE IF NOT EXISTS exam_attempts (
      user_id TEXT NOT NULL DEFAULT 'local',
      exam_id TEXT NOT NULL,
      stage_id TEXT NOT NULL,
      questions TEXT NOT NULL,
      answers TEXT NOT NULL DEFAULT '{}',
      outcomes TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'open',
      result TEXT,
      created_at TEXT NOT NULL,
      finished_at TEXT,
      PRIMARY KEY (user_id, exam_id)
    );
    CREATE TABLE IF NOT EXISTS projects (
      user_id TEXT NOT NULL DEFAULT 'local',
      project_id TEXT NOT NULL,
      code TEXT NOT NULL,
      completed_at TEXT,
      PRIMARY KEY (user_id, project_id)
    );
    CREATE INDEX IF NOT EXISTS exam_attempts_stage
      ON exam_attempts (user_id, stage_id);
  `);

  // Additive migration for databases created before exams: lessons completed
  // by passing an exam carry a skipped flag. Existing rows stay untouched.
  const lessonColumns = db.prepare("PRAGMA table_info(lesson_progress)").all() as {
    name: string;
  }[];
  if (!lessonColumns.some((column) => column.name === "skipped")) {
    db.exec(
      "ALTER TABLE lesson_progress ADD COLUMN skipped INTEGER NOT NULL DEFAULT 0"
    );
  }
  const examColumns = db.prepare("PRAGMA table_info(exam_attempts)").all() as {
    name: string;
  }[];
  if (!examColumns.some((column) => column.name === "outcomes")) {
    db.exec(
      "ALTER TABLE exam_attempts ADD COLUMN outcomes TEXT NOT NULL DEFAULT '[]'"
    );
  }
  // Additive migration for databases created before partial exams: old
  // attempts are full section attempts and keep working unchanged.
  if (!examColumns.some((column) => column.name === "scope")) {
    db.exec(
      "ALTER TABLE exam_attempts ADD COLUMN scope TEXT NOT NULL DEFAULT 'section'"
    );
  }
  if (!examColumns.some((column) => column.name === "topic_ids")) {
    db.exec(
      "ALTER TABLE exam_attempts ADD COLUMN topic_ids TEXT NOT NULL DEFAULT '[]'"
    );
  }
}

/** Deletes every row, leaving the database as new. */
export function clearDb(db: Db): void {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[];
  for (const { name } of tables) db.exec(`DELETE FROM ${name}`);
}

export type Db = Database.Database;
