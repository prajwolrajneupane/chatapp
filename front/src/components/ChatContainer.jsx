import React, { useEffect } from 'react'
import { useState } from 'react';
import socketIOClient from "socket.io-client"
import { CiChat1 } from "react-icons/ci";
import ChatLists from './ChatLists';
import InputText from './InputText';
import UserLogin from './UserLogin';
function ChatContainer() {
    const [user, setuser] = useState(localStorage.getItem('user'));
    // localstorage bata aako lai store garne yeta
const socketio = socketIOClient("http://localhost:3001");
 const [chats, setchats] = useState([]);
//  holds chat messages
useEffect(() => {
    socketio.on("chat", (senderChat) => { 
        setchats(prevChats => [...prevChats, senderChat]);
    });
    // connection yeta start hunxa, setchats ma prevchats ra updated chats basxan
// sendeerChat chai back bata aaira ho
   
    return () => {
        socketio.off("chat");
    };
    // 
}, []); 
 const sendtoSocket=(chat)=>{
  socketio.emit("chat",chat)
 }
//  sending message to the server where chat is the message
    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('avatar');
        setuser(null); 
    };

const addMessage = (chat) => {
    // chat inputText bata aairaxa
  const newChat = {
    ...chat,// this has {message: "..."}
    user: localStorage.getItem("user"),
    avatar: localStorage.getItem("avatar")
    
    // so the chat state has message, user and avatar
  };
  setchats([...chats, newChat]);//updating chats
  sendtoSocket(newChat); //send newChat to socket
};

    return (
    <div>
        {user?(

      <div>
        <div className='chat_header'>
         
            <p>
                Chat App
<CiChat1 className='chat_icon' />
            </p>
            <p className='chat_logout'  onClick={handleLogout}>

                <strong>Logout</strong>
            </p>
        </div>
<ChatLists chats={chats}/>
{/* now chatlists lai sabai chij pathaira */}
<InputText addMessage={addMessage}/>
      </div>
        ):(<UserLogin setuser={setuser}/>)
    }

    </div>
  )
}

export default ChatContainer
