import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import toast, { Toaster } from 'react-hot-toast';


const Registration = () => {

const [username, setUserName] = useState('');
const [useremail, setUserEmail] = useState('');
const [password, SetPassword] = useState('');
const [confirmpassword, setConfirmPassword] = useState('');



const handleRegisterNow = ()=>{
  console.log(username);
  console.log(useremail);
  console.log(password);
  console.log(confirmpassword);
};

  return (
   <div className='flex justify-center items-center h-screen'>
     <div className='flex flex-col gap-y-10 w-200 bg-violet-300 py-10 px-7 rounded-md'>
      <TextField onChange={(e)=>{setUserName(e.target.value)}} id="outlined-basic" label="Enter Your User Name" variant="outlined" />
      <TextField onChange={(e)=>{setUserEmail(e.target.value)}} id="outlined-basic" label="Enter Your Email" variant="outlined" />
      <TextField onChange={(e)=>{SetPassword(e.target.value)}} id="outlined-basic" label="Enter Your Password" variant="outlined" />
      <TextField onChange={(e)=>{setConfirmPassword(e.target.value)}} id="outlined-basic" label="Enter Confirm Password" variant="outlined" />
      <Button onClick={handleRegisterNow} variant="contained">Register Now</Button>
      <p className='text-center'>
        Already Have an Account?
        <Link to={'/login'}><span className='text-black'>Log In</span></Link>
      </p>
    </div>
     <Toaster />
   </div>
  )
}

export default Registration
