import fs from 'fs';
import path from 'path';
import { query } from './src/config/database.js';

const migrationsDir = './migrations';

async function runMigrations() {
  try {
    console.log('Starting database migrations...');

    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    for (const file of migrationFiles) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      console.log(`Running migration: ${file}`);
      await query(sql);
      console.log(`✓ Migration completed: ${file}`);
    }

    console.log('All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

runMigrations();
