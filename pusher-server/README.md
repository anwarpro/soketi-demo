# Pusher Server Demo

This is a simple Node.js server to demonstrate the use of the Pusher SDK with a Soketi server.

## Setup

1.  **Soketi Server:** Make sure you have a Soketi server running. You can find the instructions to set up a Soketi server [here](https://docs.soketi.app/getting-started/installation).

2.  **Configure `server.js`:**
    *   Open `server.js` and replace the placeholder values for `appId`, `key`, `secret`, `host`, and `port` with your Soketi server details.

3.  **Install dependencies:**
    *   Navigate to the `pusher-server` directory in your terminal and run:

        ```bash
        npm install
        ```

4.  **Run the server:**
    *   After installing the dependencies, you can start the server by running:

        ```bash
        npm start
        ```

    *   The server will start on port 3000.

## How it works

*   The server provides two endpoints:
    *   `/pusher/auth`: This endpoint is used to authenticate private channels for the client-side application.
    *   `/send-message`: This endpoint receives a message from the client and triggers a `new-message` event on the `private-chat-channel`.

## Connecting the client

To use this server with the client-side chat application, you need to make the following changes to the client's `app.js` file:

1.  **Update `authEndpoint`:**
    *   Change the `authEndpoint` to point to the server's authentication endpoint: `http://localhost:3000/pusher/auth`.

2.  **Use the server to send messages:**
    *   In the `messageInput` event listener, replace the `channel.trigger` call with a `fetch` call to the server's `/send-message` endpoint:

        ```javascript
        fetch('http://localhost:3000/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });
        ```
    * Also, you need to bind to `new-message` instead of `client-new-message`.