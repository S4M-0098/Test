import { useState } from 'react'
import Test from './Test.jsx'
import './App.css'



function App() {
 const [count, setCount] = useState(0)


 return (
  <>
  <div>Heyy buddy!</div>
  <div>How are you?</div>
  <Test/>
  </>
 )
}


export default App


