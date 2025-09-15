import React from 'react'
import TodoForm from './components/TodoForm'
import { TodoProvider } from './context/TodoContext'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'

const App = () => {
  return (
    <TodoProvider>
    <div className='h-screen flex items-center justify-center bg-gray-200'>
      <div className='w-full max-w-md bg-white shadow-lg p-6 rounded-lg'>
        <h1 className='text-2xl font-bold text-center'>Todo App</h1>
        <TodoForm />
        <TodoList />
        <TodoFilters />
      </div>
    </div>
    </TodoProvider>
  )
}

export default App