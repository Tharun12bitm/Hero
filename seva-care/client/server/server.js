require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patient');
const medicineRoutes = require('./routes/medicine');
const emergencyRoutes = require('./routes/emergency');
const foodRoutes = require('./routes/food');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*' }
});

global.io = io;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/food', foodRoutes);

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Socket.io connection
io.on('connection', socket => {
  console.log('✅ User Connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('❌ User Disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});