# MERN Stack App

## Setup

1. Clone the repository
2. Install dependencies:

```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
```

3. Create `.env` file in `server/` directory:

```
   PORT=5555
   MONGO_URI=your_mongodb_connection_string
```

4. Run the application:

```bash
   # Terminal 1 - Start server
   cd server
   npm run dev

   # Terminal 2 - Start client
   cd client
   npm run dev
```

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB
