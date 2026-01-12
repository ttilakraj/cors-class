import React, { useState } from 'react'

const UserDetails = () => {
    const [name,setName]=useState("");
    const handleSubmit=(event)=>{
        event.preventDefault();
        alert(`Your name is ${name}`);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type='text' value={name} onChange={(event)=>setName(event.target.value)}/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default UserDetails