// Enable pusher logging - don't include this in production
Pusher.logToConsole = true;

const pusher = new Pusher('app-key-1', {
    wsHost: 'pusher.mypc.helloanwar.com',
    wsPort: 443,
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
    cluster: 'mt1',
    authEndpoint: 'http://localhost:3000/pusher/auth' // Replace with your actual auth endpoint
});

// Subscribe to a private channel
const channel = pusher.subscribe('private-chat-channel');
channel.bind('new-message', function (data) {
    const messagesDiv = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.innerText = data.message;
    messagesDiv.appendChild(messageElement);
});

const messageInput = document.getElementById('message-input');
messageInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        const message = messageInput.value;
        messageInput.value = '';

        fetch('http://localhost:3000/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        // NOTE: You need to enable client events on your Soketi server for this to work.
        // Also, the channel must be a private or presence channel.
        // channel.bind('new-message', function (data) {
    }
});
