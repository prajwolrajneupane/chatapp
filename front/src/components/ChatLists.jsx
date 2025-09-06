import React from 'react'

function ChatLists({chats}) {
    //chatcontainer ko chats aaira
    const user=localStorage.getItem("user")
  const SenderChat=({message,username,avatar})=>
    
    {
return (
    <div>

        <img src={avatar} alt="" />
<p>
    <strong>{username}</strong> <br />
    {message}
</p>
    </div>
)

    }

     const ReceiverChat=({message,username,avatar})=>
    
    {
return (
     <div>

        <img src={avatar} alt="" />
<p>
    <strong>{username}</strong> <br />
    {message}
</p>
    </div>
)

    }
  return (
    <div className='chats_list'>
        {
            chats.map((chat, index) => {
                if (chat.user === user) {
                    return <SenderChat 
                        message={chat.message}
                        key={index}
                        username={chat.user}
                        avatar={chat.avatar}
                    />;
                } else {
                    return <ReceiverChat 
                        message={chat.message}
                        key={index}
                        username={chat.user}
                        avatar={chat.avatar}
                    />;
                }
            })
        }
    </div>
);
}

export default ChatLists
