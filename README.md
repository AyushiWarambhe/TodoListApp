#  Todo List App

##  Introduction

The **To-Do List Application** is a simple yet powerful task-management system that allows users to create, view, update, and delete their daily tasks. It follows a clean REST API architecture using Node.js, Express.js, and MongoDB for the backend and a cross-platform mobile application using React Native + Expo for the frontend.

This project supports full CRUD operations with real-time updates and data persistence in MongoDB.

---

##  Features

* Add new todos
* Edit existing todos
* Delete todos
* Toggle completion using checkbox
* MongoDB storage for todos
* REST API using Node.js + Express
* React Native mobile app with Expo

---

##  Tech Stack

Frontend → React Native, TypeScript
Backend → Node.js, Express
Database → MongoDB
HTTP Requests → Axios

---

##  Project Structure

TodoApp
    -Baackend
         -models
             -Task.js
         -routes
            -taskRoutes.js
         -.env
         -package.json
         -server.js
    -Frontend
         -app
             -index.tsx
             -layout.tsx
         -package.json
    -README.md
    -RESEARCH.md

---

##  Requirements

* Node.js installed
* npm (Node Package Manager)
* MongoDB (Local / Atlas)
* React Native environment setup (Expo)

---

##  Backend Setup

1. Open CMD
2. Create project folder: **Backend**
3. Navigate: cd todoBackend
4. Install packages: npm install express mongoose cors dotenv
5. Create .env file and add:

   * PORT=5000
   * MONGO_URI=your_mongodb_connection_string
6. Create the folder structure shown above
7. Run backend using npm start

Expected Output:

* MongoDB Connected
* Successfully running on port 5000

---

##  Frontend Setup

1. Open CMD
2. Run: npx create-expo-app@latest
3. Set project name: **Frontend**
4. Run: npm run reset-project
5. Install axios: npm install axios
6. Install ES7 React/Redux extension (VS Code )
7. Paste the code into: Frontend/app/index.tsx

In index.tsx update:
**const API = "http://YOUR_LAPTOP_IP:5000"**

To get your laptop IP → run **ipconfig** in CMD

Run frontend using:
npx expo start

After processing → QR code appears

---

## Mobile Setup

* Phone & laptop must be connected to same Wi-Fi
* Install **Expo Go** from Play Store
* Open it and scan QR code from npx expo start
* The app will load on your mobile

User can now:

* Create todos
* Edit todos
* Delete todos
* Toggle completion using checkbox
* View all saved todos

---

##  MongoDB Access

* Open **MongoDB Compass**
* Connect using your MongoDB connection string
* Open database folder to view todos inserted by user

---

##  API Endpoints for ThunderClient / Postman

Get all todos

* Method: GET
* Endpoint: http://YOUR_IP:5000/todos

Create todo

* Method: POST
* Endpoint: http://YOUR_IP:5000/todos
* Body (JSON):
  {
  "text": "Buy Milk"
  }

Update todo

* Method: PUT
* Endpoint: http://YOUR_IP:5000/todos/TODO_ID
* Body (JSON):
  {
  "text": "Updated text here"
  }

Toggle completed

* Method: PATCH
* Endpoint: http://YOUR_IP:5000/todos/TODO_ID/toggle

Delete todo

* Method: DELETE
* Endpoint: http://YOUR_IP:5000/todos/TODO_ID

🔹 Replace **YOUR_IP** with your laptop IP using ipconfig

---

##  Error Handling

* Returns **404** → Todo ID not found
* Returns **500** → Server / Database error
* Validates required fields before creating/updating

---

##  Conclusion

This project demonstrates:

* REST API development using Node.js + Express
* MongoDB database operations (CRUD)
* Backend to mobile API integration
* State management and UI updates in real-time
* Clean and scalable full-stack folder structure

A complete **full-stack mobile + backend To-Do App** for real-world task management.
