# Eventora - Full-Stack Event Booking Platform

Eventora is a full-stack MERN application that allows users to seamlessly browse, register, and pay natively without any third party tools. It features an administrative dashboard for event organizers to create and manage free and paid events. All bookings can be managed manually by an admin to handle payments directly.

## Features
- **User Authentication**: Secure login & registration with JWT and bcrypt.
- **2FA OTP Verification**: 
  - Mandatory Email OTP to activate your account upon Registration (or delayed login attempts).
  - Mandatory Email OTP to finalize and secure event ticket booking.
- **Role-Based Access**: 
  - **Admin**: Create, edit, and delete events. Confirm and reject all incoming booking requests, mark them as 'Paid' or 'Not Paid'. Access is strictly locked to database-flagged users only.
  - **User**: Browse events, submit ticket booking requests via OTP, view personal dashboard pending status, and cancel bookings.
- **Event Management**: Create free and paid events with detailed descriptions, external image URLs, dates, categories, and seating capacity.
- **Smart Booking System**:
  - Mandatory 2FA OTP to authorize a booking request.
  - All booking requests (both free and paid) enter a secure 'Pending' queue for Admin verification.
  - Seat availability accurately updates and securely validates against overbooking logic.
- **Admin Analytics Dashboard**: Track live data such as Pending Requests, Total Revenue, and Total Confirmed Paid Clients directly from the admin panel.
- **Email Notifications**: Automated email delivery upon successful booking confirmation using Nodemailer.
- **Sleek UI/UX**: Built entirely with React, Tailwind CSS, and polished with micro-interactions.

---

## 🚀 Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
You will also need a MongoDB database (e.g., [MongoDB Atlas Free Tier](https://www.mongodb.com/cloud/atlas/register)).

### 1. Environment Variables Configuration
Navigate to `backend/.env` and fill in the necessary keys:
```env
MONGO_URI=mongodb://localhost:27017/eventora
JWT_SECRET=supersecretjwtkey_eventora
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

If your backend runs on another device or a different host, set the frontend API URL in `frontend/.env`:
```env
VITE_API_URL=http://<your-device-ip>:5000/api
```

For production or tunnel-based deployment, set `frontend/.env.production` or your Vercel environment variable:
```env
VITE_API_URL=https://fancy-monkeys-rescue.loca.lt/api
```

> **Note**: For `EMAIL_PASS`, you need to generate an "App Password" from your Google Account settings, standard passwords won't work due to 2FA.

### 2. Run from Outer Folder (Single Terminal)
You can now manage both backend and frontend from the project root:

```bash
# from Eventora root
npm install
npm run install:all
npm run dev
```

- `npm run dev` starts both `backend` and `frontend` together using `concurrently`.
- `npm run dev:all` installs dependencies (backend + frontend) and starts both in one command.
- `npm run start` runs backend `start` + frontend `preview` together.

### 3. Install Dependencies
Open two separate terminals for the backend and frontend.

**Backend Terminal:** Open the [backend](./backend) folder.
```bash
cd backend
npm install --legacy-peer-deps
```

**Frontend Terminal:** Open the [frontend](./frontend) folder.
```bash
cd frontend
npm install
```

### 4. Run the Application Local Servers
**Run Backend:** Open the [backend](./backend) folder.
```bash
cd backend
npm run dev
```
*(Server will run on `http://localhost:5000`)*

**Run Frontend:** Open the [frontend](./frontend) folder.
```bash
cd frontend
npm run dev
```
*(Client will run on a local port provided by Vite, typically `http://localhost:5173`)*
