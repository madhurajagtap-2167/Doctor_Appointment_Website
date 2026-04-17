CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT CHECK(role IN ('patient', 'doctor', 'admin')) NOT NULL
);

CREATE TABLE IF NOT EXISTS Doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialization TEXT NOT NULL,
    experience INTEGER NOT NULL,
    location TEXT NOT NULL DEFAULT 'Karad',
    availability TEXT NOT NULL, -- JSON string of time slots
    profile_image TEXT
);

CREATE TABLE IF NOT EXISTS Appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    doctor_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    medical_record TEXT,
    status TEXT CHECK(status IN ('Pending', 'Confirmed', 'Cancelled')) NOT NULL DEFAULT 'Pending',
    FOREIGN KEY(user_id) REFERENCES Users(id),
    FOREIGN KEY(doctor_id) REFERENCES Doctors(id)
);
