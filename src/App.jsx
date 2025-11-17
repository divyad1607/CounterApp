import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const Increment = () => setCount(count + 1)
  const Decrement = () => {
    if(count > 0) setCount(count - 1)
  }
  return (
    <>
     <div>
     <h2>Count:{count}</h2>
     <button onClick={Increment}>Increment</button>
     <button onClick={Decrement}
     disabled={count === 0}
     >Decrement</button>
     </div>
    </>
  )
}

export default App
