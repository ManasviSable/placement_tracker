# Placement Tracker – MERN Stack Application

A web-based Placement Tracker that helps students manage and monitor their job and internship applications in one place. Users can create an account, log in securely, add applications, update their application stages, and keep track of upcoming dates.

## 1. Project Overview

Managing multiple placement and internship applications can become difficult when application details, progress, and important dates are scattered across different platforms.

The Placement Tracker provides a centralized dashboard where users can maintain their application records and monitor their progress.

Each user has a private account, and application records are associated with that user.

## 2. Key Features

- **User Registration:** Create an account using an email address and password.
- **User Login:** Log in using registered credentials.
- **Secure Authentication:** Passwords are hashed before storage, and JWT is used for authentication.
- **Add Applications:** Store company name, job role, application stage, and next important date.
- **Update Applications:** Modify application details and update their progress.
- **Delete Applications:** Remove application records.
- **Application Filtering:** Filter applications based on their current stage.
- **Upcoming Dates:** Identify applications with dates approaching soon.
- **User-specific Data:** Users can access only their own application records.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| API Communication | HTTP / REST API |
| Development Tools | Visual Studio Code, Code0 |

## 4. Application Architecture

The application follows a client-server architecture.

1. **Frontend – React.js:** Provides the user interface for registration, login, and managing placement applications.
2. **Backend – Node.js and Express.js:** Handles authentication, application operations, validation, and API requests.
3. **Database – MongoDB:** Stores user information and placement application records.
4. **Authentication – JWT:** Verifies authenticated users and protects application-related routes.

### Application Flow

```text
             USER
               |
               v
       REACT FRONTEND
               |
               v
        EXPRESS API
               |
        JWT AUTHENTICATION
               |
               v
        BACKEND LOGIC
               |
               v
          MONGODB
               |
               v
       RESPONSE TO USER
```

## 5. Database Design

The application uses two main data models.

### User

| Field | Description |
|---|---|
| Email | User's registered email address |
| Password | Hashed password |

### Application

| Field | Description |
|---|---|
| User | Reference to the owner of the application |
| Company | Company name |
| Role | Job or internship role |
| Stage | Current application stage |
| Next Date | Upcoming application-related date |

Each application is associated with a specific user. This ensures that users cannot access another user's application records.

## 6. Project Structure

```text
placement-tracker/
│
├── client/
│   └── src/
│       ├── App.jsx
│       └── api.js
│
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

*Update this structure if your actual project contains additional folders or files.*

## 7. Installation and Setup

### Prerequisites

- Node.js 20.6 or later
- MongoDB Atlas account or a local MongoDB instance
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd placement-tracker
```

### Step 2: Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Replace the placeholder values with your own credentials. Do not upload the `.env` file to GitHub.

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 8. Testing

The following test cases are relevant to the application's functionality.

| Test Case | Expected Result |
|---|---|
| Register a new user | Account should be created |
| Register with an existing email | Duplicate registration should be rejected |
| Login with incorrect credentials | Login should fail |
| Add an application | Application should be saved |
| Update application stage | Updated stage should be displayed |
| Filter applications | Matching applications should be displayed |
| Delete an application | Selected record should be removed |
| Refresh the application | Existing records should remain available |
| Login using another account | First user's records should not be accessible |

**Testing evidence:** Add the results of the tests you actually performed. Do not mark a test as passed unless you have verified it.

## 9. Screenshots

1. Registration/Login Page
2. Main Dashboard
3. Add Application Form
4. Application List
5. Updated Application Stage
6. Application Filtering

Save the screenshots in a folder named `screenshots` and insert them using Markdown:

```markdown
![Login Page](screenshots/login.png)

![Dashboard](screenshots/dashboard.png)

![Application List](screenshots/applications.png)
```

## 10. AI Tools and Development Assistance

AI tools were used as development assistance during the implementation process.

| Tool | Purpose |
|---|---|
| Claude | Initial project scaffolding and development guidance |
| ChatGPT | Technical guidance, setup assistance, troubleshooting, and documentation |
| Code0 (VS Code Extension) | Document actual coding activities performed using the required extension |

### Code0 Development Activities

Document 3–5 genuine activities performed using Code0. For each activity, include what you asked Code0 to do and how you independently checked the result.

| Activity | Work Performed | Independent Verification |
|---|---|---|
| 1 | [Describe your actual Code0 activity] | [Explain how you checked it] |
| 2 | [Describe your actual Code0 activity] | [Explain how you checked it] |
| 3 | [Describe your actual Code0 activity] | [Explain how you checked it] |

AI-generated suggestions were reviewed and tested rather than being accepted without verification.

## 11. Security Considerations

- Passwords are hashed before being stored in the database.
- JWT authentication is used to protect private routes.
- Application records are associated with their respective users.
- Backend operations restrict users to their own records.
- Environment variables are used for sensitive configuration.
- The `.env` file should not be committed to the public repository.

## 12. Future Enhancements

- Dashboard statistics and visual analytics.
- Search applications by company or role.
- Application reminders and notifications.
- Export application records.
- More detailed placement progress tracking.

## 13. Conclusion

The Placement Tracker is a MERN stack application designed to simplify the process of managing job and internship applications. It combines user authentication, database management, and application tracking in a single platform.

The project demonstrates the practical use of React.js, Node.js, Express.js, MongoDB, REST APIs, and JWT-based authentication.
