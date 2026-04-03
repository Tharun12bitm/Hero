-- SQLBook: Code
CREATE DATABASE seva_care;
USE seva_care;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('patient','family','doctor','caregiver','admin') DEFAULT 'patient',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE patient_profiles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE,
    age INT,
    blood_group VARCHAR(10),
    disease_history TEXT,
    allergies TEXT,
    emergency_contact VARCHAR(20),
    FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE medicines (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    medicine_name VARCHAR(100),
    dosage VARCHAR(50),
    time_to_take VARCHAR(20),
    taken BOOLEAN DEFAULT FALSE,
    FOREIGN KEY(patient_id) REFERENCES users(id)
);

CREATE TABLE emergency_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    location VARCHAR(255),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(patient_id) REFERENCES users(id)
);