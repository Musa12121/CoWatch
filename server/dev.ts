import app, { deleteInactiveRooms } from './app.js'

app.listen(3001, () => {
    console.log('server running on http://localhost:3001')
    setInterval(() => {
        deleteInactiveRooms();
    }, 60 * 60 * 1000);
})