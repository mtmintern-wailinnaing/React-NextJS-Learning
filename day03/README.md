#  Next.js Blog CRUD with MySQL & Zod Validation

This is a basic, clean-architecture Blog CRUD application built with **Next.js (App Router)**, **JavaScript/JSX**, **MySQL**, and **Zod Validation**. It demonstrates how to decouple concerns using Repository and Service layers, handle API Route Handlers, and catch validation errors gracefully on the frontend.

##  Features

- **Full CRUD:** Create, Read, Update, and Delete blog posts.
- **Clean Architecture:** Divided into Route Handlers, Services, and Repositories. 
- **Field-level Error Messages:** Instant validation feedback directly under each input field. 

---


### 2. Database Installation
Run the following queries in your MySQL client to set up the database and the table properly:

```sql
CREATE DATABASE IF NOT EXISTS blog_db;
USE blog_db;

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

 
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

 
CREATE TABLE sessions (
    id VARCHAR(255) PRIMARY KEY, 
    user_id INT NOT NULL,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```


### 2. Install Dependencies

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```


