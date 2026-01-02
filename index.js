const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: '*' }
});

io.on('connection', (socket) => {
    console.log('User connected with socket id:', socket.id);

    const { username } = socket.handshake.auth;

    console.log("User connected:", username);

    socket.username = username; // store on socket for later use

    socket.on('send_message', (message) => {
        const payload = {
            text: message.text,
            username: socket.username,
            socketId: socket.id
        };

        console.log('Message received:', payload);

        io.emit('receive_message', payload);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(4000, () => {
    console.log('Socket server running on port 4000');
});
