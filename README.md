# HouseHunt 🏠

HouseHunt is a modern, full-stack web application designed to connect landlords with potential tenants. It offers a seamless platform for property owners to list their spaces, tenants to book them, and administrators to oversee the entire ecosystem.

---

## 🚀 Features

### For Tenants (Users)
- **Explore Properties:** Browse beautiful property listings with detailed descriptions, pricing, and amenities.
- **Bookings:** Request to book properties for specific dates.
- **Trip Management:** View your upcoming trips and easily request booking extensions straight from the property page.

### For Landlords
- **List Properties:** Create rich property listings with amenities, contact information, and image uploads.
- **Manage Bookings:** Accept, reject, or mark tenant bookings as completed.
- **Dynamic Visibility:** When a booking is confirmed, your property automatically vanishes from the Explore page. When the trip ends, it instantly reappears!

### For Administrators
- **Admin Portal:** An exclusive dashboard to monitor platform health.
- **Moderation:** Review and approve (or reject) newly listed properties before they go public.
- **User Management:** Delete malicious users, which instantly cascade-deletes all their associated properties and bookings.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Bootstrap 5, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **File Uploads:** Multer (Local Storage)

---

## 💻 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) (or a MongoDB Atlas URI) installed.

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a separate terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## 👑 How to Access the Admin Portal

By default, all new users are created as standard users for security. To gain Admin Privileges:

1. Register a new account on the HouseHunt frontend.
2. In your MongoDB database, find your user document in the `users` collection.
3. Change the `role` field from `"user"` to `"admin"`.
4. Log out and log back into HouseHunt. You will now see the **Admin Portal** link in the navigation menu!
