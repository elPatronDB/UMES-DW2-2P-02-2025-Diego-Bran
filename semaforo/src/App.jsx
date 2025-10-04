import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState('red')

  function Contador() {
    setCount(count + 1);
  }

   useEffect(() => {
    const intervalo = setInterval(()=>{
    } ,1000)
    return () => {
      clearInterval()
    };
  }, []);


  return (
    <>
      <div className='card w-60 bg-white'>
        <div className='bg-gray-400 rounded-[10px] flex flex-col'>
          <div className='bg-gray-800'> 

          </div>
          <div className='bg-red-600 rounded-[100px]'>
            ROJO
          </div>
          <div className='bg-yellow-600 rounded-[100px]'>
            AMARILLO
          </div>
          <div className='bg-green-600 rounded-[100px]'>
            VERDE
          </div>
        </div>
      </div>
    </>
  )
}

export default App
