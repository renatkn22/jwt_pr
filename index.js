require('dotenv').config();

const express = require('express');
const cors = require('cors');

const sequelize = require('./config/db');

const User = require('./models/User');
const Task = require('./models/Task');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Маршруты
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Запуск сервера
const PORT = process.env.PORT || 5000;

const start = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL connected');

        await sequelize.sync();
        console.log('Database tables synchronized');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database error:', error.message);
        process.exit(1);
    }
};

start();