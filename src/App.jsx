import React, { useRef } from 'react'
import { useState, useCallback, useEffect } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [passsword,setPassword] = useState("")


  const passswordGenerator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789"
    if(characterAllowed) str += "!@#$%^&*()_+}"
    for (let index = 0; index < length; index++) {
      let char = Math.floor(Math.random() * str.length )
      pass += str.charAt(char)
    }
    setPassword(pass)

  },[length,numberAllowed,characterAllowed,setPassword])


 const copyPasswordToClipboard = useCallback(()=>{
  passwordRef.current?.select()
  // passwordRef.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(passsword)
 },[passsword])



  useEffect (()=>{
    passswordGenerator()
  },[length,numberAllowed,characterAllowed,passswordGenerator])


const passwordRef =  useRef(null)

  //  console.log(characterAllowed);
          console.log(numberAllowed);
  // passswordGenerator()


  return (
    <> <div className='flex items-center justify-center h-screen'>
      <div className='w-full h-30 max-w-lg mx-auto shadow-md rounded-lg px-2 my-8 text-orange-500 bg-gray-700 '>
      <h1 className='text-white text-3xl text-center' >Password Generator</h1>
        <input type="text" name="" id="" value={passsword} className='outline-none w-10/12 py-1 px-3 bg-white rounded-lg' placeholder='Password' readOnly ref = {passwordRef} />
        <button className='outline-none bg-blue-500 text-white px-2 py-0.5 mx-1.5 shrink-0 hover:bg-blue-300 hover:text-black duration-500 cursor-pointer' onClick={copyPasswordToClipboard}>Copy</button>
  

<div className='flex text-sm gap-x-5 my-3'>
        <div className='flex items-center gap-x-4 m-1'>
          
          <input type="range" name="" id="" min={6} max={100} value={length} className='cursor-pointer' 
          onChange={(e)=>{setLength(e.target.value)}}/>
          <label htmlFor="" >Length : {length}</label> 

          
           <div className='flex items-center gap-x-1'>
          <input type="checkbox" id="numberInput" defaultChecked={numberAllowed}  
          // onChange={()=>{
          //   setNumberAllowed((prev)=>!prev)
          // }}

          //another easy way
          onChange={(e)=>{setNumberAllowed(e.target.checked)}}
          />
          <label htmlFor="numberInput">Numbers</label>
          </div> 

          <div>
          <input type="checkbox" defaultChecked={characterAllowed} id="characterInput" onChange={(e)=>{setCharacterAllowed(e.target.checked)
           
          }}/>
          <label htmlFor="characterInput">Characters </label>
        </div>

         
          
          
 
        </div>
      </div>




      </div>

      </div>
    </>
  )
}

export default App
