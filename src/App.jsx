import { useCallback, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[length,setLength]=useState(8);
  const[number,setNumber]=useState(false);
  const[char,setChar]=useState(false);
  const[password,setPassword]=useState();
  const passwordRef=useRef(null);
  const passwordGenerator=useCallback(()=>
    {
      let pass=" ";
      let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if(number)
      {
        str+="0123456789";
      }
      if(char)
      {
        str+="!@#$%^&*()";
      }
      for(let i=1;i<=length;i++)
      {
        let index=Math.floor(Math.random()*str.length +1);
        pass+=str.charAt(index);
      }
      setPassword(pass);
    },[length,number,char,setPassword])


    const copyPassword=useCallback(()=>{
     
      passwordRef.current?.setSelectionRange(0,20); //for mobile devices
       passwordRef.current?.select();   //to highlight after copying the password
      window.navigator.clipboard.writeText(passwordRef.current.value);
      alert("Password Copied to Clipboard");

    },[password])


    useEffect(()=>
    {
      passwordGenerator();
    },[length,number,char,passwordGenerator])


  return (
   <div className='main-box'>
    <h1>Password Generator</h1>
    <div className='inner-box'>
      <input type="text" value={password} readOnly placeholder='Password'  ref={passwordRef}/>
      <button onClick={copyPassword}>Copy</button>
    </div>
    <div className='option'>
        <input type='range' onChange={(evt)=>{setLength(evt.target.value)}} ></input>
        <label >Length: ({length})</label>
        <input className='number' type='checkbox' id='numinput' defaultChecked={number} onChange={(prev)=>
          {
            setNumber(prev.target.checked)
          }
        }></input>
        <label htmlFor='numinput'>Numbers</label>
        <input className='number' type='checkbox' id='charinput' defaultChecked={char} onChange={(prev)=>
          {
            setChar(prev.target.checked)
          }
        }></input>
        <label htmlFor='charinput'>Characters</label>
    </div>
   </div>
  )
}

export default App
