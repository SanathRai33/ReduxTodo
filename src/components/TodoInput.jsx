import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../redux/slices/todoSlice';

const TodoInput = () => {

  const dispatch = useDispatch();

  const [todo, setTodo] = useState('')

  function addTodoToStore() {
    dispatch(addTodo(todo))
  }

  return (
    <div className="todo-input">
      <input type="text" onChange={(e) => setTodo(e.target.value)} value={todo} />
      <button onClick={addTodoToStore}>Add todo!!</button>
    </div>

  )
}

export default TodoInput
