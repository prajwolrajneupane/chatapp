const express=require("express")
const http=require("http");

const Server=require("socket.io").Server

const app=express();
const server=http.createServer(app)
const io=new Server(server,{
    cors:{
        origin:"*"
    }
})

io.on("connection",(socket)=>{
        // io.on("connection" Runs whenever a new client (browser) connects via Socket.IO.
// socket is the connected client socket
    console.log("connected");
    socket.on("chat",chat=>{
        // this is listening the the message coming from frontend
      io.emit("chat",chat)  
    //   connected sabalai message pathaide
    })
    socket.on("disconnect",()=>{
        console.log("disconnected");
        
    })
})

server.listen("3001",()=>{
    console.log("running on 3001")
    });
    
