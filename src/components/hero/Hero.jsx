import React from 'react'
import{useState } from 'react'

const tasks = [
    {id:1,title:"hello"},
     {id:2,title:"KTM"},
      {id:3,title:"BMW"},
       {id:4,title:"APRILLIA"},
]
const Hero = ({title}) => {
    const[count,setCount] = useState(0);
  return (
    <div>
        <ul>
            {tasks.map((task)=>(
                <li key={task.id}>{task.title} </li>

            ))}
        </ul>
     <h1>{title}</h1>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)}>addition</button>
     <button onClick={()=>setCount(count-1)}>subtraction</button>
    </div>
  )
}

export default Hero
