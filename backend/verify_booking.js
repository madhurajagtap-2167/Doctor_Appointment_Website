const { getDb } = require('./database/db');

async function testBooking() {
  const db = await getDb();
  
  const payload = {
    user_id: 1,
    doctor_id: 1,
    date: '2026-04-20',
    time: '10:00 AM',
    medical_record: null
  };

  console.log('Attempting to insert test booking:', payload);

  try {
    const result = await db.run(
      'INSERT INTO Appointments (user_id, doctor_id, date, time, medical_record) VALUES (?, ?, ?, ?, ?)',
      [payload.user_id, payload.doctor_id, payload.date, payload.time, payload.medical_record]
    );
    console.log('SUCCESS! Booking inserted with ID:', result.lastID);
    
    // Clean up
    await db.run('DELETE FROM Appointments WHERE id = ?', [result.lastID]);
    console.log('Test booking cleaned up.');
  } catch (error) {
    console.error('FAILURE! Could not insert booking:', error.message);
    process.exit(1);
  }
  
  process.exit(0);
}

testBooking();
