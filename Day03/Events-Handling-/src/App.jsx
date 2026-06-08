import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { PackingList, People } from './components/ConditionalRendering'
import { ToDoList } from './components/ToDoList'
import { ProductList } from './components/ProductList'
import { LifeCycleTest } from './components/LifeCycleTest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello I am continuous testing conditional rendering.....</h1>
      <PackingList />
      <People /> {/* Condional Rendering Tesing */}
      <ToDoList />
      <ProductList />
      <LifeCycleTest />
    </>
  )
}

export default App
