import React from 'react'
import { useState } from 'react'
import { Button, TextField} from '@mui/material'

    
const StateBasic = () => {
  var[name, setName] = useState("Devu")
  const[a,seta] = useState()
  const inputHandler = (e) => {
  console.log(e.target.value)
    setName(e.target.value)
  }

  const submit=()=>{
  seta(name)
  }
  return (
    <div>
      <br /><br /><br />
      <h1> Welcome {a}</h1>
      <TextField variant="outlined" onChange={inputHandler} /><br /><br />
      <Button variant='contained' onClick={submit}>Add</Button>
      </div>
  )
}

export default StateBasic