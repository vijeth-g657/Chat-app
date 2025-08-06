const express = require('express')
require('dotenv').config()
const { Server } = require('socket.io')
const http = require('http')
const getUserDetailsFromToken = require('../helpers/getUserDetailsFromToken')

const app = express()

// Socket Connection
const server = http.createServer(app)
const io = new Server(server,  {
    cors: {
        origin: process.env.FRONTEND_URL,
        credentials: true
    }
})

/*
    socket running at https://localhost:8080/
*/

// To check if user is online
const onlineUser = new Set()

io.on('connection', async(socket) => {
    console.log('connected user', socket.id)

    const token = socket.handshake.auth.token

    // console.log('token', token)

    // current user details
    const user = await getUserDetailsFromToken(token)

    // console.log('user-details', user)

    // Create a room
    socket.join(user?._id)
    onlineUser.add(user?._id)

    io.emit('onlineUser', Array.from(onlineUser))

    socket.on('message-page', (userId)=>{
        console.log('userId', userId)
    })

    // console.log('user', user)

    // disconnect
    socket.on('disconnect', ()=>{
        onlineUser.delete(user?._id)
        console.log('disconnected user', socket.id)
    })
})

module.exports = {
    app,
    server
}