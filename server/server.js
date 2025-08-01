const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/detail', require('./routes/detail.routes'));
app.use('/api/admin/', require('./routes/admin.routes'));
// app.use('/api/game', require('./routes/game.routes'));
// app.use('/api/room', require('./routes/room.routes'));
// app.use('/api/payment', require('./routes/payment.routes'));
// Add more routes as needed

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
