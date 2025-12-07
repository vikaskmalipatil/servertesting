const WebSocket=require("ws");
const server=new WebSocket.Server({port:4000});
server.on('connection',(socket)=>{
    console.log('Client connected');
    socket.send('Hello From Super60 Server');
    socket.on('message',(message)=>{
        console.log("Message from User:",message.toString());
        socket.send(`new message: ${message}`)

    });
    socket.on('close',()=>{
        console.log('client disconnected');
    });
});
console.log('webSocket server running on ws://localhost:4000');