const express = require('express');
const bodyParser = require('body-parser');
const Pusher = require('pusher');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Replace with your Pusher credentials
const pusher = new Pusher({
  appId: 'app-id-1',
  key: 'app-key-1',
  secret: 'app-secret-1',
  cluster: 'mt1',
  host: 'pusher.mypc.helloanwar.com',
  port: '443',
  useTLS: true
});

// Authentication endpoint for private channels
app.post('/pusher/auth', (req, res) => {
  const socketId = req.body.socket_id;
  const channel = req.body.channel_name;
  const auth = pusher.authenticate(socketId, channel);
  res.send(auth);
});

// Endpoint to trigger an event
app.post('/send-message', (req, res) => {
  const message = req.body.message;
  pusher.trigger('private-chat-channel', 'new-message', { message }).catch(err => console.error(err));
  res.status(200).send('Message sent');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
