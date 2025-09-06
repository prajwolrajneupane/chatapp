import React, { useState } from 'react'

function InputText({addMessage}) {
// add message is function of chatcontainer
    
    const [message, setmessage] = useState("");
 const sendMessage=()=>{

    addMessage({message})
    // Chatcontainer lai user ko message pathairaxa
    setmessage("")
 }
    return (
    <div>
   <textarea 
  name='message' 
  id='message' 
  rows='6'
  value={message} 
  onChange={(e) => setmessage(e.target.value)}
  // user le lekhya message ma rakheko
></textarea>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default InputText
