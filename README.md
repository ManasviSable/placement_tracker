# Placement Tracker – MERN Stack Application

A web app that helps students keep job and internship applications in one place. Users can create an account, add applications, update their stage and keep track of upcoming dates.

## 1. Project Overview
Application details and dates are easy to lose when they are scattered across different platforms. Placement Tracker keeps them in one private dashboard for each user.

## 2. Features
- Register and log in with email and password
- Passwords hashed with bcrypt; private routes protected with JWT
- Add applications with company, role and next date
- Change an application's stage: Applied, Test, Interview, Offer or Rejected
- Delete applications
- Filter by stage
- Highlight dates that are today or within the next 2 days
- Each user can access only their own records

## 3. Technology Stack
| Component | Technology |
|---|---|
| Frontend | React.js with Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Token |
| Password security | bcryptjs |
| API | REST over HTTP |

## 4. Architecture
```text
React frontend → Express API → JWT check (private routes) → Mongoose → MongoDB
```

| Method | Route | Purpose |
|---|---|---|
| POST | /api/register | Create account |
| POST | /api/login | Log in |
| GET | /api/applications | List own applications |
| POST | /api/applications | Add an application |
| PATCH | /api/applications/:id | Change stage |
| DELETE | /api/applications/:id | Delete an application |

## 5. Database Design
**User:** email (unique), password (hashed)

**Application:** user (owner), company, role, stage, nextDate, createdAt, updatedAt

## 6. Project Structure
```text
placement-tracker/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/ (main.jsx, App.jsx, api.js, style.css)
├── screenshots/
├── server/
│   ├── index.js
│   ├── models.js
│   ├── package.json
│   └── .env.example
├── .gitignore
├── GUIDE.md
└── README.md
```

## 7. Setup and Run
You need Node.js 20.6 or later, npm, and MongoDB (local or Atlas).

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_FOLDER
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and set:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Run `npm start`. The API runs at `http://localhost:5000`.

In a second terminal, from the project folder:

```bash
cd client
npm install
npm run dev
```

Open the address shown in the terminal. Never upload `.env` to GitHub.

## 8. Test Cases
| Test case | Expected result | Actual result |
|---|---|---|
| Register a new user | Account is created | Passed |
| Log in with correct details | Dashboard opens | Passed |
| Register an existing email | Rejected | Not yet tested |
| Wrong password | Login fails | Not yet tested |
| Add an application | It is saved | Passed |
| Change stage | New stage is shown | Not yet tested |
| Filter | Only matching records shown | Not yet tested |
| Delete | Record is removed | Not yet tested |
| Refresh the page | Records remain | Not yet tested |
| Log in as another user | First user's records are hidden | Not yet tested |

## 9. Screenshots
Screenshots of the application are available in the `screenshots` folder.

## 10. AI Development Experience
| Tool | Purpose |
|---|---|
| Claude | Generated the starter code, setup guide and README draft |
| ChatGPT | Technical guidance, setup help, troubleshooting and documentation |

**Code0:** No development activities have been completed with Code0 yet.

## 11. Security
- Passwords are stored only as hashes
- Every application query is limited to the logged-in user
- Secrets are kept in environment variables

## 12. Known Limitations
- Company, role and date cannot be edited after adding
- No password reset or reminders
- The login token is kept in localStorage

## 13. Future Enhancements
Editing, search, reminders, export and simple statistics.
