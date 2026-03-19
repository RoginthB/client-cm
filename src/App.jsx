import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import ChatBox from './components/ChatBox'
import MessageBox from './components/MessageBox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <NavBar title={"Career Master"} menus={["Home", "About", "Contact"]} /> */}
      {/* <div className='grid grid-cols-6'>
        <div className='text-white bg-amber-50'>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque odit soluta laborum? Officia fuga ipsa odio ex in. Magni sint mollitia libero, suscipit accusantium officia a expedita doloribus vitae quisquam?</p>
        </div>
        <div className='col-span-5'>
        </div>
      </div> */}
          <ChatBox />
        


    </>
  )
}

export default App
