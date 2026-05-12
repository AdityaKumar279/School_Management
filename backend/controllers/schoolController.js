import pool from '../config/database.js';
import calculateDistance from '../utils/calculateDistance.js';

const validateCoordinate = (value, name) => {
  if (value === undefined || value === null || value === '') {
    throw new Error(`${name} is required`);
  }

  const number = Number(value);
  if (Number.isNaN(number) || !isFinite(number)) {
    throw new Error(`${name} must be a valid number`);
  }

  return number;
};

export const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address) {
      return res.status(400).json({ error: 'Name and address are required.' });
    }

    const lat = validateCoordinate(latitude, 'Latitude');
    const lon = validateCoordinate(longitude, 'Longitude');

    const [result] = await pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name.trim(), address.trim(), lat, lon]
    );

    return res.status(201).json({
      message: 'School added successfully',
      schoolId: result.insertId,
    });
  } catch (error) {
    if (error.message.includes('required') || error.message.includes('valid number')) {
      return res.status(400).json({ error: error.message });
    }

    // console.error('Error adding school:', error);
    return res.status(500).json({ error: 'Failed to add school' });
  }
};

export const listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    const lat = validateCoordinate(latitude, 'Latitude');
    const lon = validateCoordinate(longitude, 'Longitude');

    const [schools] = await pool.execute('SELECT id, name, address, latitude, longitude FROM schools');

    const schoolsWithDistance = schools.map((school) => ({
      ...school,
      distanceKm: Number(
        calculateDistance(lat, lon, school.latitude, school.longitude).toFixed(3)
      ),
    }));

    schoolsWithDistance.sort((a, b) => a.distanceKm - b.distanceKm);

    return res.json({ schools: schoolsWithDistance });
  } catch (error) {
    if (error.message.includes('required') || error.message.includes('valid number')) {
      return res.status(400).json({ error: error.message });
    }

    // console.error('Error listing schools:', error);
    return res.status(500).json({ error: 'Failed to list schools' });
  }
};
