import React from 'react'
import { Button , TextField} from '@mui/material'
import { useState } from 'react'
const Name = () => {
    const[text,setText] = useState("")
  return (
    <div>
        <br /><br /><br /><br />
        <h1>welcome to {text}</h1>
        <Button variant='contained' color='success' onClick={() => setText("React")}>React</Button>&nbsp;&nbsp;
        <Button variant='contained' color='error' onClick={() => setText("JavaScript")}>JavaScript</Button>&nbsp;&nbsp;
        <Button variant='contained' color='warning' onClick={() => setText("HTML")}>HTML</Button>&nbsp;&nbsp;
      
    </div>
  )
}

export default Name
