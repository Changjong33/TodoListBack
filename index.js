const express = require('express');
const cors = require('cors');
const todoRoutes = require('./src/routes/todoRoutes');
const subtaskRoutes = require('./src/routes/subtaskRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/todos', todoRoutes);
app.use('/subtasks', subtaskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
