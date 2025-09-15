import React, { useState } from 'react'
import { useTodos } from '../context/TodoContext'

const TodoForm = () => {

  const { addTodo } = useTodos()
  const [text , setText] = useState<string>("")

  const handleSubmit = (e : React.FormEvent) => {
    e.preventDefault()
    addTodo(text)
    setText("")
  }

  return (
    <form onSubmit={handleSubmit} className='flex gap-2 my-4'>
        <input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder='Enter Todo ...' className='flex-1 border p-2 border-gray-200 rounded' />
        <button className='bg-blue-500 text-white px-4 py-2 rounded' type='submit'>Add</button>
    </form>
  )
}

export default TodoForm