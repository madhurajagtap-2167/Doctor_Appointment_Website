const { getDb } = require('./db');
const fs = require('fs');
const path = require('path');

const sampleDoctors = [
  { name: 'Dr. Amit Patil', specialization: 'Cardiologist', experience: 10, location: 'Karad' },
  { name: 'Dr. Sneha Jadhav', specialization: 'Gynecologist', experience: 8, location: 'Karad' },
  { name: 'Dr. Rahul Deshmukh', specialization: 'Dermatologist', experience: 7, location: 'Karad' },
  { name: 'Dr. Pooja Shinde', specialization: 'Dentist', experience: 6, location: 'Karad' },
  { name: 'Dr. Suresh Pawar', specialization: 'Orthopedic', experience: 12, location: 'Karad' },
  { name: 'Dr. Neha Chavan', specialization: 'Pediatrician', experience: 5, location: 'Karad' },
  { name: 'Dr. Vikram Jagtap', specialization: 'Neurologist', experience: 11, location: 'Karad' },
  { name: 'Dr. Kavita More', specialization: 'ENT Specialist', experience: 9, location: 'Karad' },
  { name: 'Dr. Sameer Kadam', specialization: 'Urologist', experience: 10, location: 'Karad' },
  { name: 'Dr. Ritu Mane', specialization: 'Ophthalmologist', experience: 7, location: 'Karad' },
  { name: 'Dr. Arjun Salunkhe', specialization: 'Oncologist', experience: 13, location: 'Karad' },
  { name: 'Dr. Meena Yadav', specialization: 'Endocrinologist', experience: 9, location: 'Karad' },
  { name: 'Dr. Anil Bhosale', specialization: 'General Physician', experience: 15, location: 'Karad' },
  { name: 'Dr. Priya Khot', specialization: 'Psychiatrist', experience: 6, location: 'Karad' },
  { name: 'Dr. Nitin Sawant', specialization: 'Gastroenterologist', experience: 14, location: 'Karad' }
];

const defaultAvailability = JSON.stringify(["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"]);
const defaultImage = 'https://ui-avatars.com/api/?background=random&name=';

async function seed() {
  try {
    const db = await getDb();
    
    // Run schema
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    await db.exec(schemaSql);
    console.log('Schema executed.');

    // Check if doctors already exist
    const doctorCount = await db.get('SELECT COUNT(*) as count FROM Doctors');
    if (doctorCount.count === 0) {
      console.log('Seeding doctors...');
      
      const stmt = await db.prepare(
        'INSERT INTO Doctors (name, specialization, experience, location, availability, profile_image) VALUES (?, ?, ?, ?, ?, ?)'
      );

      for (const doc of sampleDoctors) {
        await stmt.run(
          doc.name, 
          doc.specialization, 
          doc.experience, 
          doc.location,
          defaultAvailability, 
          defaultImage + encodeURIComponent(doc.name)
        );
      }
      await stmt.finalize();
      console.log('15 Doctors seeded successfully.');
    } else {
      console.log('Database already seeded with doctors.');
    }

  } catch (error) {
    console.error('Error seeding DB:', error);
  }
}

seed();
