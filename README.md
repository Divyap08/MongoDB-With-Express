# MongoWithExpress – Chat Application

A simple chat application developed using **Node.js, Express.js, MongoDB, and EJS**. This project demonstrates how to build a backend application, connect MongoDB with Express, and perform CRUD-related operations using Mongoose.

##  Features

- Create new chat messages.
- View all chat messages.
- Edit existing chat messages.
- Update chat messages in MongoDB.
- Display sender and receiver details.
- Display message creation date and time.
- Render dynamic web pages using EJS.
- Store and manage chat data using MongoDB and Mongoose.

##  Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – ODM for interacting with MongoDB.
- **EJS** – Template engine for rendering dynamic HTML pages.
- **HTML & CSS** – Frontend structure and styling.
- **Method-Override** – To support PUT and DELETE HTTP methods through HTML forms.

##  Project Structure

```text
MongoWithExpress/
│
├── models/
│   └── chat.js
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   └── edit.ejs
│
├── init.js
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

##  Installation and Setup

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd MongoWithExpress
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Make sure MongoDB is running and configure your MongoDB connection string in the project.

5. Start the application:

   ```bash
   nodemon index.js
   ```

6. Open your browser and visit:

   ```text
   http://localhost:8080
   ```

   (Use the port configured in your application.)

## Learning Objectives

Through this project, I learned:

- How to connect MongoDB with a Node.js and Express application.
- How to create schemas and models using Mongoose.
- How to perform database operations using Mongoose.
- How to create Express routes and handle HTTP requests.
- How to use `req.params` and `req.body`.
- How to render dynamic pages using EJS.
- How to implement create, read, and update operations.
- How to use Git and GitHub for version control.

##  Author

**Divya Patil**

This project is part of my journey in learning backend development with Node.js, Express.js, and MongoDB.
