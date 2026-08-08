# JWT Authentication Project

## Project Flow

```text
Register
   |
   v
Login
   |
   v
JWT Token
   |
   v
Auth Middleware
   |
   v
Profile
   |
   v
Logout
```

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
└── server.js
```

## Languages Used

* JavaScript
* HTML
* CSS

## Technologies Used

* Node.js
* Express.js
* MongoDB
* EJS

## Third-Party Modules

* express
* mongoose
* dotenv
* bcryptjs
* jsonwebtoken
* ejs
* nodemon

## Main Features

* User Registration
* User Login
* JWT Authentication
* Authentication Middleware
* Protected Profile
* Logout
* MongoDB Database
* EJS Frontend
