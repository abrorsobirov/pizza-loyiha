// prisma/migrations ichidagi yangi SQL fayllarni bazaga bir martadan qo'llaydi
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";
import config from "../src/config/default.js";

const dir = new URL("./migrations/", import.meta.url);

export async function migrate() {
  const client = new pg.Client({ connectionString: config.migrationUrl });
  await client.connect();
  try {
    await client.query("BEGIN");
    // Ikki build bir vaqtda ishlasa, biri ikkinchisini kutadi
    await client.query("SELECT pg_advisory_xact_lock(727001)");
    await client.query(
      `CREATE TABLE IF NOT EXISTS "_app_migrations" ("name" TEXT PRIMARY KEY, "appliedAt" TIMESTAMPTZ NOT NULL DEFAULT now())`,
    );
    const { rows } = await client.query(`SELECT "name" FROM "_app_migrations"`);
    const applied = new Set(rows.map((r) => r.name));
    const entries = await readdir(dir, { withFileTypes: true });
    const names = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();

    for (const name of names) {
      if (applied.has(name)) continue;
      await client.query(await readFile(new URL(`${name}/migration.sql`, dir), "utf8"));
      await client.query(`INSERT INTO "_app_migrations" ("name") VALUES ($1)`, [name]);
      console.log(`Jadvallar yaratildi: ${name}`);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    await client.end();
  }
}
