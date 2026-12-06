const express = require('express');
const Task = require('../models/Task');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Получить все задания пользователя
router.get('/', authMiddleware, async (req, res) => {
    try {
        const tasks = await Task.findAll({
            where: { userId: req.user.id }
        });

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Создать задание
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Title is required'
            });
        }

        const task = await Task.create({
            title: title.trim(),
            userId: req.user.id
        });

        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Обновить задание
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        if (task.userId !== req.user.id) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        const { title, completed } = req.body;

        if (title !== undefined) {
            task.title = title;
        }

        if (completed !== undefined) {
            task.completed = completed;
        }

        await task.save();

        res.json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Удалить задание
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        if (task.userId !== req.user.id) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        await task.destroy();

        res.json({
            message: 'Task deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;