import React from 'react'
import { useTodos } from '../context/TodoContext'

const TodoList = () => {

const {todos , filter , toggleTodo , deleteTodo} = useTodos()

const filtered = filter === "all"
                  ? todos 
                  : filter === "active"
                  ? todos.filter(todo => !todo.completed)
                  : todos.filter(todo => todo.completed)

  return (
    <ul className='space-y-2 mb-4'>
      {
        filtered.map(todo => (
          <li
            key={todo.id}
            className='flex justify-between items-center border border-gray-400 p-2 rounded'
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              className={`cursor-pointer ${todo.completed ? "line-through text-gray-500" : ""}`}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))
      }
      {
        filtered.length === 0 && (
          <p className='text-center text-gray-400'>No Todos</p>
        )
      }
    </ul>
  )
}

export default TodoList