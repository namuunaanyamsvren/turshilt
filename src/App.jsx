import { useEffect, useState } from 'react';
import axios from 'axios';

import './App.css'

function App() {
  const [count, setCount] = useState()
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(()=>{
    const testFetch = async()=>{
    let data = await axios.get(`${apiUrl}`)
    setCount(data.data.message)
    return data
    }
  })
  return (
    <>
    </>
  )
}

export default App
