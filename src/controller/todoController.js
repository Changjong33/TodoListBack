const prisma = require('../utils/prisma');
const { createTodoSchema, updateTodoSchema, reorderTodosSchema } = require('../schema/todoSchema');

const getTodos = async (req, res) => {
    try {
        const todos = await prisma.todo.findMany({
            include: {
                subtasks: {
                    orderBy: { id: 'asc' }
                }
            },
            orderBy: {
                order: 'asc'
            }
        });
        res.json(todos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
};

const createTodo = async (req, res) => {
    try {
        const { text, date } = await createTodoSchema.validateAsync(req.body);

        const lastTodo = await prisma.todo.findFirst({
            orderBy: { order: 'desc' }
        });
        const newOrder = lastTodo ? lastTodo.order + 1 : 0;

        const todo = await prisma.todo.create({
            data: {
                text,
                date,
                order: newOrder,
                completed: false
            },
            include: { subtasks: true }
        });
        res.json(todo);
    } catch (error) {
        if (error.isJoi) {
            return res.status(400).json({ error: error.details[0].message });
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to create todo' });
    }
};

const updateTodo = async (req, res) => {
    const { id } = req.params;
    try {
        const { text, completed, date, order } = await updateTodoSchema.validateAsync(req.body);

        const todo = await prisma.todo.update({
            where: { id },
            data: {
                text,
                completed,
                date,
                order
            },
            include: { subtasks: true }
        });
        res.json(todo);
    } catch (error) {
        if (error.isJoi) {
            return res.status(400).json({ error: error.details[0].message });
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to update todo' });
    }
};

const deleteTodo = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.todo.delete({
            where: { id }
        });
        res.json({ message: 'Todo deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete todo' });
    }
};

const reorderTodos = async (req, res) => {
    try {
        const { todos } = await reorderTodosSchema.validateAsync(req.body);

        await prisma.$transaction(
            todos.map((t, index) =>
                prisma.todo.update({
                    where: { id: t.id },
                    data: { order: index }
                })
            )
        );
        res.json({ message: 'Todos reordered' });
    } catch (error) {
        if (error.isJoi) {
            return res.status(400).json({ error: error.details[0].message });
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to reorder todos' });
    }
};

module.exports = {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    reorderTodos
};
