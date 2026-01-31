import axios from 'axios';

const main_URL = 'http://localhost:3000/'


const http = axios.create({
    baseURL : main_URL,
    headers : {
        'Content-Type' : 'application/json'
    }
})


const NotesCRUD ={
    getAll: () => http.get('/notions'),
    create: (data) => http.post('/notions', data),
    update: (id, data) => http.put(`/notions/${id}`, data),
    delete: (id) => http.delete(`/notions/${id}`),
    getAllTodos: () => http.get('/todos'),
    createTodo: (data) => http.post('/todos', data),
    updateTodo: (id, data) => http.put(`/todos/${id}`, data),
    deleteTodo: (id) => http.delete(`/todos/${id}`)
}

export default NotesCRUD