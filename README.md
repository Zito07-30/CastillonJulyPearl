## Dependencies
- Node.js
- Express.js
- TypeScript
- React.js
- CORS
- ts-node-dev
- Vite

## Backend Setup
- mkdir backend
- cd backend
- npm init -y

## Install ug CORS
- npm install express cors

## install typescript and ts-node-dev
- npm install -D typescript@5.9.3 ts-node-dev@2.0.0 @types/node @types/express @types/cors

## Create configuration sa typescript
- npx tsc --init



## Frontend (Sa lahi na terminal)
- mkdir frontend
- npm create vite@latest frontend -- --template react-ts
- cd frontend
- npm install
- npm run dev

## API Endpoints
GET /api/library
- Retrieve all library(books).

GET /api/library/:id
- Retrieve a specific library(books) by ID.


## Frontend URL
http://localhost:5173


## How to Run
1. Ipa run ang backend server
2. Start and frontend sa another terminal.
3. Open ang link na gihatag ( http://localhost:5173 ) sa browser.
4. Ma view na ang books na naa sa library.