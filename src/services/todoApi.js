import axios from "axios"

const BASE_URL = "https://jsonplaceholder.typicode.com/todos"

export const fetchTodosApi = () =>
  axios.get(`${BASE_URL}?_limit=10`)

export const addTodoApi = (payload) =>
  axios.post(BASE_URL, payload)

export const deleteTodoApi = (id) =>
  axios.delete(`${BASE_URL}/${id}`)