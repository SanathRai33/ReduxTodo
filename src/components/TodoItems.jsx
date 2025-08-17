import React from 'react'
import { useDispatch } from 'react-redux'
import { removeTodo, updateStatus } from '../redux/slices/todoSlice';

const TodoItems = ({ id, text, status }) => {

  const dispatch = useDispatch();

  const removeTodoFromStrore = () => {
    dispatch(removeTodo(id))
  }

  function toggleStatus(){
    dispatch(updateStatus(id))
  }

  return (
    <div className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={status}
          onChange={toggleStatus}
        />
        <p className={status ? "completed" : ""}>{text}</p>
      </div>
      <button onClick={removeTodoFromStrore}>Remove</button>
    </div>

  )
}

export default TodoItems
