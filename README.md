# JobPortal (MERN Stack)

A simple, clean, and practical Job Portal web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed to demonstrate core full-stack concepts including REST APIs, JWT authentication, role-based access control, CRUD operations, and form validation.

---

## Features

### Public
- Browse all available jobs
- Search jobs by title
- Filter jobs by location and job type
- View full job details
- Register and Login with JWT authentication

### Job Seeker
- View Job Seeker Dashboard with application summary
- Apply for jobs with resume link and cover letter
- Automatic prevention of duplicate job applications
- View all submitted applications and track status (`Pending`, `Shortlisted`, `Rejected`, `Accepted`)
- Update personal profile (skills, experience, resume link, location, bio)

### Recruiter
- View Recruiter Dashboard
- Post new job listings
- View, edit, and delete only their own posted jobs
- View candidate applications for their jobs
- Update application status (`Pending`, `Shortlisted`, `Rejected`, `Accepted`)
- Update recruiter/company profile

---

## Tech Stack

- **Frontend:** React.js, React Router DOM, Axios, HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js, REST API, JWT (`jsonwebtoken`), `bcryptjs`
- **Database:** MongoDB, Mongoose

---

## Project Structure

```text
job-portal/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.js
│       ├── App.css
│       └── index.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .env.example
└── README.md
```

---

## MongoDB Setup

You can use either **local MongoDB** or **MongoDB Atlas**:

1. **Local MongoDB:**
   - Install MongoDB Community Server and start the MongoDB service.
   - Use connection string: `mongodb://127.0.0.1:27017/jobportal`
2. **MongoDB Atlas (Cloud):**
   - Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
   - Create a database user and allow network access (e.g., `0.0.0.0/0` for testing).
   - Copy your connection string into `MONGO_URI`.

---

## Environment Variables

Copy `.env.example` to `.env` inside `job-portal/` (or inside `job-portal/server/`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobportal
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

---

## Installation

1. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Install Frontend Dependencies:**
   ```bash
   cd ../client
   npm install
   ```

---

## How to Run

1. **Start the Backend Server** (from `job-portal/server`):
   ```bash
   npm run dev
   ```
   The backend runs on `http://localhost:5000`.
   On an empty database, the server automatically seeds 6 sample jobs and 2 sample test accounts:
   - **Job Seeker:** `seeker@example.com` / `password123`
   - **Recruiter:** `recruiter@example.com` / `password123`

   You can also run the seed script manually:
   ```bash
   npm run seed
   ```

2. **Start the Frontend Client** (from `job-portal/client`):
   ```bash
   npm start
   ```
   The React app runs on `http://localhost:3000`.

---

## API Overview

### Auth
- `POST /api/auth/register` - Register a new user (`jobseeker` or `recruiter`)
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/me` - Get current authenticated user

### Jobs
- `GET /api/jobs` - Get all jobs (supports `?search=`, `?location=`, `?jobType=`)
- `GET /api/jobs/:id` - Get single job details
- `POST /api/jobs` - Create a job *(Recruiter only)*
- `PUT /api/jobs/:id` - Update own job *(Recruiter owner only)*
- `DELETE /api/jobs/:id` - Delete own job *(Recruiter owner only)*

### Applications
- `POST /api/applications` - Apply for a job *(Job Seeker only)*
- `GET /api/applications/my` - Get logged-in job seeker's applications *(Job Seeker only)*
- `GET /api/applications/job/:jobId` - Get applications for a specific job *(Recruiter owner only)*
- `PUT /api/applications/:id/status` - Update application status *(Recruiter owner only)*

### Profile
- `GET /api/users/profile` - Get user profile *(Authenticated)*
- `PUT /api/users/profile` - Update user profile *(Authenticated)*

---

## User Workflow

1. **Recruiter Workflow:**
   Register/Login as a Recruiter -> Go to **Post Job** -> Publish a job -> Manage jobs in **My Jobs** (Edit/Delete) -> Click **Applications** on a job to review applicants and update their status.
2. **Job Seeker Workflow:**
   Register/Login as a Job Seeker -> Browse/Search/Filter jobs on **Jobs** -> Open **Job Details** -> Submit resume link and cover letter -> Track application status in **My Applications** -> Update skills and resume link in **Profile**.

---

## Testing Steps

Verify the end-to-end workflows after starting both servers:

1. **Register & Login:** Register a new Recruiter and a new Job Seeker (verify duplicate email is rejected).
2. **Recruiter Job CRUD:** Create a job, edit its title/salary, and verify delete removes it.
3. **Search & Filter:** Search jobs by title and filter by location/job type on `/jobs`.
4. **Apply & Duplicate Check:** As a Job Seeker, open a job and apply with a resume link and cover letter. Revisit the same job and verify duplicate application is blocked.
5. **Review & Status Update:** As the Recruiter who posted that job, open **My Jobs -> Applications**, view the applicant details, and change the status to `Shortlisted` or `Accepted`.
6. **Status Sync:** Log back in as the Job Seeker and confirm the updated status is visible in **My Applications**.
