const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Task = sequelize.define('Task', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

// Связь пользователя с заданиями
User.hasMany(Task, {
    foreignKey: 'userId',
    onDelete: 'CASCADE'
});

Task.belongsTo(User, {
    foreignKey: 'userId'
});

module.exports = Task;