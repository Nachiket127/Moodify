# Moodify

## 1. What is this repo?

Based on the repository's contents and the metadata found in `Backend/package.json`, **Moodify** appears to be a music-oriented web application backend. The presence of the `node-id3` library strongly suggests that the application is designed to read or manipulate metadata (such as artist name, album, and genre) from MP3 files. 

The project is structured as a modern Node.js application using the Express.js framework. It integrates several "heavy-lifting" services for a production-like environment, including:
*   **Database Management**: Utilizing MongoDB via Mongoose for persistent storage.
*   **Caching**: Using Redis (via `ioredis`) to potentially cache user sessions or frequently accessed music metadata.
*   **Media Handling**: Leveraging `multer` for handling file uploads and `@imagekit/nodejs` for managing and serving image assets (likely album art or user profiles).
*   **Security**: implementing `jsonwebtoken` (JWT) for stateless authentication and `bcryptjs` for secure password hashing.

While the frontend code is not explicitly detailed in the provided context, the backend is clearly configured to act as a RESTful API, as evidenced by the `cors` and `cookie-parser` dependencies which facilitate secure, cross-origin communication with a client application.

## 2. How all main components connect

The architecture of Moodify follows a decoupled, modular pattern common in professional Node.js development. The application entry point is `Backend/server.js`, which serves as the "orchestrator" for the environment.

### Data and Logic Flow

1.  **Initialization**: `Backend/server.js` loads environment variables using `dotenv`. It specifically configures global DNS settings using `dns.setServers(["8.8.8.8","1.1.1.1"])`, ensuring that the server resolves external API calls (like those to ImageKit or MongoDB Atlas) through reliable Google and Cloudflare resolvers.
2.  **Database Connection**: The server calls the connection logic exported from `Backend/src/config/database.js`. This likely establishes a persistent connection to a MongoDB instance before the server starts listening for traffic.
3.  **Application Middleware**: The core logic is housed in `Backend/src/app.js`. This file likely configures the Express application, attaching global middlewares such as:
    *   `cors()`: To allow requests from specific frontend origins.
    *   `cookie-parser()`: To handle authentication tokens stored in browser cookies.
    *   `express.json()`: To parse incoming JSON payloads.
4.  **Service Integration**:
    *   **Audio Processing**: When an MP3 is uploaded, the system likely uses `multer` to store the file temporarily and `node-id3` to extract tags.
    *   **Image Storage**: Image files (like covers) are offloaded to ImageKit to ensure fast content delivery (CDN).
    *   **Caching Layer**: `ioredis` is integrated, suggesting that the application optimizes performance by reducing database hits for repetitive queries.

```mermaid
graph TD
    Client["Client (Frontend App)"] -->|"REST API Requests"| Server["Backend/server.js"]
    
    subgraph "Server Internals"
        Server -->|"Invokes"| App["Backend/src/app.js (Express)"]
        Server -->|"Initializes"| DBConn["Backend/src/config/database.js"]
        
        App -->|"Uses"| Middlewares["Middlewares (CORS, JWT, Cookies)"]
        App -->|"Processes Audio"| ID3["node-id3 (Metadata Extraction)"]
        App -->|"Handles Uploads"| Multer["multer (File Streaming)"]
    end
    
    DBConn -->|"Connects"| MongoDB[("MongoDB (Mongoose)")]
    App -->|"Caches Data"| Redis[("Redis (ioredis)")]
    App -->|"Stores Media"| ImageKit["ImageKit (CDN/Media Hosting)"]
```

## 3. Repository Structure

```shell
Nachiket127/Moodify/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   └── app.js
│   ├── node_modules/
│   │   ├── @imagekit/
│   │   ├── ioredis/
│   │   ├── mongoose/
│   │   └── node-id3/
│   ├── .env (Excluded via .gitignore)
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
└── README.md
```

## 4. Other important information

### Tech Stack Deep-Dive
*   **Express.js (v5.2.1)**: Interestingly, the `Backend/package.json` specifies Express 5, which is the latest major evolution of the framework, offering improved promise handling and better routing performance.
*   **Mongoose (v9.7.2)**: Used for Object Data Modeling (ODM). It provides a schema-based solution to model application data and includes built-in type casting, validation, and query building.
*   **Redis Integration**: The presence of `ioredis` indicates a focus on low-latency operations. In a music application context, this is often used for:
    *   Storing real-time "Now Playing" status.
    *   Rate limiting API requests.
    *   Caching heavy aggregation queries (e.g., "Top 50 Mood Tracks").
*   **Authentication Flow**: The combination of `bcryptjs` and `jsonwebtoken` suggests a secure signup/login flow. Passwords are hashed in `Backend/src/app.js` (or associated controllers) before being stored in MongoDB, and sessions are verified via JWT tokens passed in headers or cookies.

### Key Development Scripts
Inside the `Backend/` directory, you can manage the application using the following npm scripts found in `Backend/package.json`:
*   `npm run dev`: Starts the server using `nodemon` (via `npx nodemon server.js`). This enables hot-reloading, which automatically restarts the server whenever file changes are detected in the `Backend/` directory.
*   `npm test`: A placeholder script currently echoing an error, indicating that a formal testing suite (like Jest or Mocha) has not yet been implemented in this version.

### Notable Implementation Details
A unique aspect of this repository is the manual DNS server configuration in `Backend/server.js`:
```javascript
const dns = require("dns")
dns.setServers(["8.8.8.8","1.1.1.1"])
```
This is a staff-level engineering choice often made to bypass unreliable ISP-provided DNS or to ensure that the environment behaves identically across local development, Docker containers, and various cloud providers. It prevents "EAI_AGAIN" errors which frequently plague Node.js applications connecting to external database clusters under heavy load.