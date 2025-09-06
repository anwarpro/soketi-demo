# Pusher JS Soketi Chat Demo

This is a simple client-side chat application to demonstrate the use of Pusher JS with a Soketi server.

## Setup

1.  **Soketi Server:** Make sure you have a Soketi server running. You can find the instructions to set up a Soketi server [here](https://docs.soketi.app/getting-started/installation).

2.  **Configure `app.js`:**
    *   Open `app.js` and replace the placeholder values for `app-key`, `wsHost`, and `wsPort` with your Soketi server details.
    *   This demo uses a private channel (`private-chat-channel`) and client events. You need to enable client events in your Soketi server configuration. You also need to implement an authentication endpoint on your server that handles the authentication for private channels. Replace the `authEndpoint` value with your actual authentication endpoint.

3.  **Run the application:**
    *   You can run this application by serving the `index.html` file through a web server. A simple way to do this is to use Python's built-in HTTP server:

        ```bash
        python3 -m http.server
        ```

    *   Open your browser and navigate to `http://localhost:8000`.

## How it works

*   The application connects to your Soketi server using Pusher JS.
*   It subscribes to a private channel called `private-chat-channel`.
*   When you type a message and press Enter, the message is sent as a client event (`client-new-message`) on the channel.
*   The application is also listening for `client-new-message` events on the channel. When it receives a new message, it displays it on the screen.

**Note:** For client events to work, the channel must be a private or presence channel, and you must enable client events on your Soketi server.