import React from 'react'
import { useSelector } from 'react-redux'
import TodoItems from './TodoItems';

const TodoList = () => {

  const todos = useSelector(state => state.todos);

  return (
    <div className="todo-list">
      {todos.map((todo, idx) => (
        <TodoItems key={idx} id={todo.id} text={todo.text} status={todo.status} />
      ))}
    </div>

  )
}

export default TodoList
