import { useState, useEffect } from 'react';
import NotesCRUD from '../../Section/sectionCRUD';
import './ToDoList.css';

const ToDoList = () => {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState('');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const response = await NotesCRUD.getAllTodos();
            setTodos(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addTodo = async () => {
        if (newTodo.trim()) {
            try {
                const response = await NotesCRUD.createTodo({ text: newTodo, completed: false });
                setTodos([...todos, response.data]);
                setNewTodo('');
            } catch (error) {
                console.log(error);
            }
        }
    };

    const deleteTodo = async (id) => {
        try {
            await NotesCRUD.deleteTodo(id);
            setTodos(todos.filter(todo => todo.id !== id));
        } catch (error) {
            console.log(error);
        }
    };

    const toggleComplete = async (id) => {
        const todo = todos.find(t => t.id === id);
        try {
            const response = await NotesCRUD.updateTodo(id, { ...todo, completed: !todo.completed });
            setTodos(todos.map(t => t.id === id ? response.data : t));
        } catch (error) {
            console.log(error);
        }
    };

    const startEdit = (id, text) => {
        setEditingId(id);
        setEditingText(text);
    };

    const saveEdit = async () => {
        try {
            const response = await NotesCRUD.updateTodo(editingId, { text: editingText });
            setTodos(todos.map(t => t.id === editingId ? response.data : t));
            setEditingId(null);
            setEditingText('');
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="todo-list">
            <h1>To Do List</h1>
            <div className="add-todo">
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Add new todo"
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button onClick={addTodo}>Add</button>
            </div>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleComplete(todo.id)}
                        />
                        {editingId === todo.id ? (
                            <input
                                type="text"
                                value={editingText}
                                onChange={(e) => setEditingText(e.target.value)}
                                onBlur={saveEdit}
                                onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                                autoFocus
                            />
                        ) : (
                            <span onDoubleClick={() => startEdit(todo.id, todo.text)}>{todo.text}</span>
                        )}
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ToDoList;