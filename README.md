# Event Ticketing System

A full-stack event management and ticketing platform where users can browse events, book tickets, and check in via QR code scanning. Includes an admin panel for managing events.

🔗 **Live Demo:** https://event-ticketing-system-1-j00p.onrender.com

## Features
- Browse upcoming events
- Book tickets for events
- QR code-based ticket scanning for check-in
- Admin panel to create, edit, and delete events

## Tech Stack
- **Frontend:** React, React Router, Axios, React Hot Toast
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Deployment:** Render

## Getting Started

### Backend
```bash
cd backend
npm install
npm start

cd frontend
npm install
npm start

MONGO_URI=your_mongodb_connection_string
PORT=5000

## API Endpoints
- `POST /api/events/create` — Create an event
- `GET /api/events/all` — Get all events
- `GET /api/events/:id` — Get a single event
- `PUT /api/events/:id` — Update an event
- `DELETE /api/events/:id` — Delete an event
