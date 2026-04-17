const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function check() {
  const db = await open({
    filename: path.join(__dirname, 'backend', 'database', 'database.sqlite'),
    driver: sqlite3.Database
  });

  console.log('--- Tables ---');
  const tables = await db.all("SELECT name FROM sqlite_master WHERE type='table'");
  console.log(tables);

  console.log('\n--- Appointments Schema ---');
  try {
    const schema = await db.all("PRAGMA table_info(Appointments)");
    console.log(schema);
  } catch (e) {
    console.log('Appointments table missing or error:', e.message);
  }

  console.log('\n--- Recent Appointments ---');
  try {
    const apps = await db.all("SELECT * FROM Appointments LIMIT 5");
    console.log(apps);
  } catch (e) {
    console.log('Error querying Appointments:', e.message);
  }

  await db.close();
}

check();
