const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function fix() {
  const dbPath = path.join(__dirname, 'database', 'database.sqlite');
  console.log('Connecting to database at:', dbPath);
  
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  console.log('Checking for medical_record column...');
  const tableInfo = await db.all("PRAGMA table_info(Appointments)");
  const hasColumn = tableInfo.some(col => col.name === 'medical_record');

  if (!hasColumn) {
    console.log('Column "medical_record" NOT found. Adding it now...');
    await db.run("ALTER TABLE Appointments ADD COLUMN medical_record TEXT");
    console.log('Column "medical_record" added successfully.');
  } else {
    console.log('Column "medical_record" already exists. No action needed.');
  }

  await db.close();
  console.log('Done.');
}

fix().catch(err => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
