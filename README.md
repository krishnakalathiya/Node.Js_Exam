# JWT Authentication Project

A beginner-friendly authentication project built with Node.js, Express.js, MongoDB, JWT, and EJS.

## Features

* User Registration
* User Login
* Password Hashing using bcrypt
* JWT Authentication
* Authentication Middleware
* Protected Profile API
* EJS Login Page
* EJS Register Page
* EJS Profile Page
* Logout functionality
* MongoDB Database Connection
* Separate frontend JavaScript and CSS files

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token
* bcryptjs
* EJS
* HTML
* CSS
* JavaScript
* dotenv

## Project Structure

```text
jwt-lab/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── authRoutes.js
│   │
│   └── views/
│       ├── login.ejs
│       ├── register.ejs
│       └── profile.ejs
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── login.js
│       ├── register.js
│       └── profile.js
│
├── .env
├── package.json
├── package-lock.json
└── server.js
```

## Installation

Clone the project or create a new project folder.

Install the required packages:

```bash
npm install
```

If packages are not installed, use:

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken ejs
```

For development:

```bash
npm install --save-dev nodemon
```

## Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/jwt_lab

JWT_SECRET=your_secret_key
```

Do not share your real JWT secret or database credentials publicly.

## Run the Project

For normal execution:

```bash
node server.js
```

For development using nodemon:

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

## Authentication Flow

### Register

User opens:

```text
/register
```

The user enters:

* Name
* Email
* Password

The registration request is sent to:

```text
POST /api/auth/register
```

The password is hashed before being stored in MongoDB.

### Login

User opens:

```text
/login
```

The user enters:

* Email
* Password

The login request is sent to:

```text
POST /api/auth/login
```

If the credentials are correct, the server generates a JWT token.

The token is stored in the browser and is used for authenticated requests.

### Profile

After successful login, the user is redirected to:

```text
/profile
```

The profile page sends the JWT token with the request.

The protected API is:

```text
GET /api/auth/profile
```

The authentication middleware verifies the JWT token before allowing access.

The profile displays:

```text
Name
Email
```

### Logout

When the user clicks Logout:

* JWT token is removed from the browser
* User is redirected to the Login page

## API Endpoints

### Register

```text
POST /api/auth/register
```

Request body:

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "123456"
}
```

### Login

```text
POST /api/auth/login
```

Request body:

```json
{
    "email": "john@example.com",
    "password": "123456"
}
```

Successful response contains a JWT token.

### Profile

```text
GET /api/auth/profile
```

Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

This route is protected by authentication middleware.

## Pages

| Page     | URL         |
| -------- | ----------- |
| Login    | `/login`    |
| Register | `/register` |
| Profile  | `/profile`  |

## Authentication Flow

```text
Register
   |
   v
User Created
   |
   v
Login
   |
   v
JWT Token Generated
   |
   v
Token Stored
   |
   v
Profile
   |
   v
JWT Verification
   |
   v
User Name and Email
```

If the user is not logged in:

```text
Profile
   |
   v
No JWT Token
   |
   v
Login Page
```

## Important Notes

* Passwords are stored in hashed form.
* JWT is used for authentication.
* Profile API is protected by middleware.
* The JWT secret should be stored in the `.env` file.
* The `.env` file should not be uploaded to GitHub.
* Use `.gitignore` to exclude `.env` and `node_modules`.

## .gitignore

Create a `.gitignore` file:

```text
node_modules/
.env
```

## Project Purpose

This project is created for learning and practicing:

* Node.js
* Express.js
* MongoDB
* REST APIs
* JWT Authentication
* Middleware
* EJS
* Frontend and backend integration
