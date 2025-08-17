import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  return (
    <div className="todo-container">
      <h1>My Todo App ✅</h1>
      <TodoInput />
      <TodoList />
    </div>

  )
}

export default App
