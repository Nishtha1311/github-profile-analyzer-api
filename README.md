# 🚀 GitHub Profile Analyzer API

A RESTful backend API built with **Node.js, Express.js, MySQL, and Sequelize** that analyzes GitHub user profiles using the GitHub Public API and stores valuable insights in a MySQL database.

> Developed as a backend assignment demonstrating REST API development, third-party API integration, database management, validation, and deployment.

---

## 🌐 Live Demo

**Base URL**

https://github-profile-analyzer-api-a677.onrender.com

---

## 📂 GitHub Repository

https://github.com/Nishtha1311/github-profile-analyzer-api

---

# ✨ Features

- Analyze any public GitHub profile
- Fetch GitHub profile data using GitHub Public API
- Store analyzed profiles in MySQL
- Refresh existing profile data
- Delete analyzed profiles
- Retrieve all analyzed profiles
- Retrieve a single analyzed profile
- Search profiles by username
- Pagination support
- Sorting support
- Statistics endpoint
- Input validation using Express Validator
- Clean MVC architecture

---

# 🛠 Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MySQL
- Sequelize ORM

### API

- GitHub REST API

### Validation

- Express Validator

### Deployment

- Render
- Railway MySQL

---

# 📁 Folder Structure

```
github-profile-analyzer-api
│
├── config
│   └── db.js
│
├── controllers
│   └── githubController.js
│
├── middleware
│   └── errorHandler.js
│
├── models
│   └── Profile.js
│
├── routes
│   └── githubRoutes.js
│
├── services
│   └── githubService.js
│
├── utils
│   └── calculateInsights.js
│
├── validators
│   └── githubValidator.js
│
├── app.js
├── server.js
├── package.json
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Nishtha1311/github-profile-analyzer-api.git
```

Move inside the project

```bash
cd github-profile-analyzer-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=github_analyzer
DB_USER=root
DB_PASSWORD=your_password

GITHUB_API=https://api.github.com
```

Run the project

```bash
npm run dev
```

---

# 📌 API Endpoints

## Analyze GitHub Profile

```http
POST /api/github/analyze/:username
```

Example

```http
POST /api/github/analyze/octocat
```

---

## Get All Profiles

```http
GET /api/github
```

Supports

- Search
- Pagination
- Sorting

Example

```http
GET /api/github?page=1&limit=5&search=octo&sort=followers
```

---

## Get Single Profile

```http
GET /api/github/:username
```

---

## Refresh Profile

```http
PUT /api/github/refresh/:username
```

---

## Delete Profile

```http
DELETE /api/github/:username
```

---

## Statistics

```http
GET /api/github/stats
```

---

# 📊 Stored Insights

Each analyzed profile stores:

- Username
- Name
- Avatar URL
- GitHub Profile URL
- Bio
- Company
- Location
- Blog
- Public Repositories
- Followers
- Following
- Public Gists
- Account Age
- Total Stars
- Total Forks
- Most Starred Repository
- Primary Programming Language
- Analysis Timestamp

---

# 📦 Sample Response

```json
{
  "success": true,
  "message": "Profile analyzed successfully",
  "data": {
    "username": "octocat",
    "followers": 23153,
    "publicRepos": 8,
    "totalStars": 21648,
    "primaryLanguage": "Ruby"
  }
}
```

---

# 🚀 Future Improvements

- Authentication
- Rate Limiting
- Caching
- Docker Support
- Swagger Documentation
- Unit Testing
- CI/CD Pipeline

---

# 👩‍💻 Author

**Nishtha Vatsa**

GitHub

https://github.com/Nishtha1311

LinkedIn

https://www.linkedin.com/in/nishtha-vatsa

---