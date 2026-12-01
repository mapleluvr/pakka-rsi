import { DatabaseSync } from 'node:sqlite';

/** Domain-owned external contention fixture. No schema access or Runtime internals. */
export function blockSqliteWrites(file: string): () => void {
  const blocker = new DatabaseSync(file);
  blocker.exec('BEGIN IMMEDIATE');
  let released = false;
  return () => {
    if (!released) {
      blocker.exec('ROLLBACK');
      blocker.close();
      released = true;
    }
  };
}
