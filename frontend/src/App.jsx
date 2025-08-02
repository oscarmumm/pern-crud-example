import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');

    const fetchTasks = async () => {
        const res = await axios.get(API_URL);
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async () => {
        if (!title.trim()) return;
        await axios.post(API_URL, { title });
        setTitle('');
        fetchTasks();
    };

    const toggleTask = async (id, completed) => {
        await axios.put(`${API_URL}/${id}`, { completed: !completed });
        fetchTasks();
    };

    const deteleTask = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        fetchTasks();
    };

    return (
        <div className='p-4 max-w-md mx-auto'>
            <h1 className='text-2xl font-bold mb-4'>Mis Tareas</h1>
            <div className='flex mb-4 gap-2'>
                <input
                    className='border p-2 flex-1'
                    placeholder='Nueva tarea'
                    value={title}
                    type='text'
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    className='bg-blue-500 text-white px-4'
                    onClick={addTask}
                >
                    Agregar
                </button>
            </div>
            <ul>
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        className='flex justify-between items-center mb-2'
                    >
                        <span
                            onClick={() => toggleTask(task.id, task.completed)}
                            className={`cursor-pointer ${
                                task.completed ? 'line-through text-gray-500' : ''
                            }`}
                        >
                            {task.title}
                        </span>
                        <button
                            onClick={() => deteleTask(task.id)}
                            className='text-red-500'
                        >
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
