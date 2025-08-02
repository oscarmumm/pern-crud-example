const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ---------------- RUTAS ----------------
// Obtener todas las tareas
app.get('/api/tasks', async (req, res) => {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
    res.json(result.rows);
});
// Agregar una nueva tarea
app.post('/api/tasks', async (req, res) => {
    const { title } = req.body;
    const result = await pool.query(
        `INSERT INTO tasks (title, completed) VALUES ($1, false) RETURNING *`,
        [title]
    );
    res.json(result.rows[0]);
});
// Modificar una terea (en este casose cambia el valor de completada o no completada)
app.put('/api/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    await pool.query(`UPDATE tasks SET completed = $1 WHERE id = $2`, [
        completed,
        id,
    ]);
    res.sendStatus(200);
});
// Eliminar una tarea
app.delete('/api/tasks/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query(`DELETE FROM tasks WHERE id = $1`, [id]);
    res.sendStatus(200);
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});
