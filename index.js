const io = require("socket.io")(8000, {
    cors: {
        origin: "*"
    }
});

const users = {};

io.on("connection", socket => {

    // When new user joins
    socket.on('new-user-joined', name => {
        console.log("New User:", name);

        users[socket.id] = name;
        socket.broadcast.emit('user-joined', name);
    });

    // When someone sends message
    socket.on('send', message => {
        socket.broadcast.emit('receive', {
            message: message,
            name: users[socket.id]
        });
    });

    // When user leaves
    socket.on('disconnect', () => {
        socket.broadcast.emit('leave', users[socket.id]);
        delete users[socket.id];
    });
});