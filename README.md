# Pusher (Soketi) Demo

This repository contains a simple client-server application to demonstrate real-time messaging using Pusher (or a self-hosted Soketi server).

## Project Structure

*   `/pusher-server`: A Node.js Express server that handles authentication and message sending.
*   `/pusher-client`: A simple HTML/JavaScript client that receives and displays messages.

## Prerequisites

*   [Node.js](https://nodejs.org/) installed on your machine.
*   A Pusher account or a running Soketi server.

## Running the Server

1.  Navigate to the `pusher-server` directory:
    ```bash
    cd pusher-server
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

3.  Start the server:
    ```bash
    npm start
    ```

The server will start on port 3000.

## Running the Client

To run the client, you can either open the `pusher-client/index.html` file directly in your web browser, or serve it with a simple HTTP server.

### Using a Python HTTP Server (Recommended)

If you have Python installed, you can use its built-in HTTP server to serve the client.

1.  Navigate to the `pusher-client` directory:
    ```bash
    cd pusher-client
    ```

2.  Start the Python HTTP server. The command depends on your Python version:

    *   **Python 3:**
        ```bash
        python -m http.server 8000
        ```

    *   **Python 2:**
        ```bash
        python -m SimpleHTTPServer 8000
        ```

3.  Open your web browser and navigate to `http://localhost:8000`.

### Opening the File Directly

1.  Open the `pusher-client/index.html` file in your web browser.

2.  You can open the browser's developer console to see the Pusher logs.

## Configuration

The Pusher configuration is hardcoded in both the client and server files.

*   **Server:** `pusher-server/server.js`
*   **Client:** `pusher-client/app.js`

You should replace the placeholder credentials with your actual Pusher or Soketi credentials.

### `pusher-server/server.js`

```javascript
const pusher = new Pusher({
  appId: 'app-id-1',
  key: 'app-key-1',
  secret: 'app-secret-1',
  cluster: 'mt1',
  host: 'pusher.mypc.helloanwar.com',
  port: '443',
  useTLS: true
});
```

### `pusher-client/app.js`

```javascript
const pusher = new Pusher('app-key-1', {
    wsHost: 'pusher.mypc.helloanwar.com',
    wsPort: 443,
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
    cluster: 'mt1',
    authEndpoint: 'http://localhost:3000/pusher/auth' // Replace with your actual auth endpoint
});
```
