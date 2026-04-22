import { Button,  TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
     <TextField label="Name" variant='outlined'/> <br /><br />
     <TextField label="Email"variant='outlined'/> <br /><br />
     <TextField label="Password" variant='outlined' type='password'/><br /><br />
     <Button variant="contained">Signup</Button>     
    </div>
  )
}

export default Signup
