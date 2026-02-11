import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [obj, setMood] = useState({
    mood:"😐 Neutral",
    count_Angry :0,
    count_Sad:0,
    count_Happy:0
})

  return (
    <>
    <p>cureant: {obj.mood}</p>
 
        <button id="1" onClick={() => setMood( {...obj,count_Angry: obj.count_Angry+1,mood :" Angry 😡"})}>
          mood is  Angry 
        </button>
        <button onClick={() => setMood({ ...obj, count_Sad: obj.count_Sad +1,mood:" Sad 😢"})}>
          mood is sad 
        </button>
        <button onClick={() => setMood({...obj,count_Happy:obj.count_Happy +1,mood :" Happy 😀"})}>
          mood is Happy 
        </button>
       
        <p>Mood Counter:   😀  Happy: {obj.count_Happy}   | 😢 Sad: {obj.count_Sad}    |  😡 Angry: {obj.count_Angry} </p>
         <button onClick={() => {
          let random = Math.floor(Math.random()*3)+1
          if(random === 1){
            setMood({...obj,mood:" 😀  Happy"})
          } 
          if(random === 2){
            setMood({...obj,mood:"😢 Sad"})
          } 
          if(random === 3){
            setMood({...obj,mood:" 😡 Angry"})
          } 
          }
         }>
          RANDOM
        </button>

        <button onClick={() => setMood({mood:"😐 Neutral",count_Angry:0,count_Happy:0,count_Sad:0})}>
          RESET
        </button>

    </>
  )
}

export default App
