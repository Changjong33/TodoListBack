const prisma = require('../utils/prisma');
const { createSubtaskSchema, updateSubtaskSchema } = require('../schema/subtaskSchema');

const createSubtask = async (req, res) => {
    const { id } = req.params; // todoId
    try {
        const { text } = await createSubtaskSchema.validateAsync(req.body);

        const subtask = await prisma.subtask.create({
            data: {
                text,
                todoId: id,
                completed: false
            }
        });
        res.json(subtask);
    } catch (error) {
        if (error.isJoi) {
            return res.status(400).json({ error: error.details[0].message });
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to create subtask' });
    }
};

const updateSubtask = async (req, res) => {
    const { id } = req.params;
    try {
        const { text, completed } = await updateSubtaskSchema.validateAsync(req.body);

        const subtask = await prisma.subtask.update({
            where: { id },
            data: {
                text,
                completed
            }
        });
        res.json(subtask);
    } catch (error) {
        if (error.isJoi) {
            return res.status(400).json({ error: error.details[0].message });
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to update subtask' });
    }
};

const deleteSubtask = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.subtask.delete({
            where: { id }
        });
        res.json({ message: 'Subtask deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete subtask' });
    }
};

module.exports = {
    createSubtask,
    updateSubtask,
    deleteSubtask
};
