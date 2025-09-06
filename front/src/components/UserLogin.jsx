import React from 'react'
import { useState } from 'react';
import { CiLogin } from "react-icons/ci";
import _ from "lodash"
function UserLogin({setuser}) {
    const [userName, setuserName] = useState();
    const HandleUser=()=>{
        if(!userName) return;
     localStorage.setItem("user",userName)
     setuser(userName)
     localStorage.setItem('avatar',`https://picsum.photos/id/${_.random(1,1000)}/237/200/300`)
    }
  return (
    <div className=' bg-red-400'>
        <div className='login_title'>

<CiLogin className='bg-red-600'/>

<h1>Get Started</h1>
        </div>

    <div className='login_form'>

<input type="text" placeholder='Enter your Name' onChange={(e)=>setuserName(e.target.value)} />
<button onClick={HandleUser}>Login</button>
    </div>

    </div>
  )
}

export default UserLogin
