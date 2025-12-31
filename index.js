require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); // Allow React frontend
app.use(express.json());

const authRoutes = require('./routes/auth');
const classRoutes = require('./routes/classes');
const serviceRoutes = require('./routes/services');
const contactRoutes = require('./routes/contacts');

app.use('/auth', authRoutes);
app.use('/classes', classRoutes);
app.use('/services', serviceRoutes);
app.use('/contacts', contactRoutes);
const pool = require('./config/db');

app.get('/campuses', async (req,res) => {

try {

const [rows] = await pool.query('SELECT * FROM classes ORDER BY id DESC');

res.json(rows);

} catch(err){ res.status(500).json({error: err.message}); }

});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



