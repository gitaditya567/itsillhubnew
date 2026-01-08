const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

dotenv.config();
connectDB();

const app = express();

// 🔐 CORS (VERY IMPORTANT)
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://itskillhubnew.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/users', authRoutes);
app.use('/api/payment', paymentRoutes);

// Health check (optional but recommended)
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
