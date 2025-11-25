Task Manager (Full Stack Java + React + Docker + Railway)

A fully working full-stack project built with Java Spring Boot, React, Docker, and deployed to Railway.
This README explains every part of the system in simple language, ensuring that even after many years, the entire project remains comprehensible.

-------------------------------------------------------------
📌 1. Project Overview

This project is a simple Task Manager application that allows users to:

Add tasks

View tasks

Delete tasks

Ask AI for help writing better task descriptions (plan)
It is designed as a learning + practical full-stack project that covers:

Java backend

React frontend

REST APIs

H2 database

Docker containerization

Docker Compose

Railway deployment

This is not only a working application but also a long-term reference for learning full-stack development properly.

-------------------------------------------------------------

📌 2. Why I Built This Project

I built this because I wanted to learn full-stack Java development practically:

I wanted something simple but real.

I wanted a project where I could understand every file and every folder.

I wanted to practice writing APIs, connecting the frontend and backend, and deploying them.

I wanted to learn Docker, because every real company uses it.

I wanted to deploy it online to show in my portfolio and to understand cloud concepts.

I wanted to add AI features in the future (text generation for tasks).

This project helped me build confidence in Java, React, and deployment.

-------------------------------------------------------------
📌 3. High-Level Architecture
┌────────────────────────┐
│        Frontend        │ React + Vite + JS
│   (task-manager UI)    │
└──────────┬─────────────┘
           │ REST Calls
           ▼
┌────────────────────────┐
│        Backend         │ Java Spring Boot
│  (Task APIs, Database) │
└──────────┬─────────────┘
           │ JDBC / JPA
           ▼
┌────────────────────────┐
│        Database        │ H2 In-Memory DB
└────────────────────────┘
And everything runs inside Docker:
frontend → docker container (nginx)
backend  → docker container (java)

Managed by:
docker-compose.yml

-------------------------------------------------------------
📌 4. Folder Structure Explained (Very Simple)
task-manager/
│
├── backend/                # Spring Boot project
│   ├── src/main/java/...  # Controllers, services, entities
│   ├── src/main/resources/application.properties
│   ├── Dockerfile         # Backend Docker build instructions
│   └── pom.xml            # Maven dependencies
│
├── frontend/              # React app
│   ├── src/               # Components and UI
│   ├── public/            # Static assets
│   ├── Dockerfile         # Frontend Docker build instructions
│   └── package.json
│
├── docker-compose.yml      # Runs frontend + backend together
└── README.md               # You are reading this

-------------------------------------------------------------
📌 5. Backend (Java Spring Boot) – Explanation
✔ Responsibilities

Exposes REST APIs for tasks

Stores tasks in H2 in-memory DB

Handles create, read, and delete

Allows CORS for the frontend

Runs on port 8080

✔ Important Files

Task.java → Entity (database table)

TaskRepository.java → JPA Repository

TaskService.java → Business logic

TaskController.java → REST API layer

TaskmanagerApplication.java → Main class

✔ API Endpoints
| Method | Endpoint      | Description     |
| ------ | ------------- | --------------- |
| GET    | `/tasks`      | Fetch all tasks |
| POST   | `/tasks`      | Add a new task  |
| DELETE | `/tasks/{id}` | Delete task     |

-------------------------------------------------------------
📌 6. Frontend (React) – Explanation

✔ Responsibilities

Shows the task list

Allows adding and deleting tasks

Calls the backend using the fetch API

Simple UI written with CSS (no Tailwind)

Built using Vite for speed

✔ Important Files

App.jsx – Main UI logic

AddTask.jsx – Form for adding a task

TaskList.jsx – List of tasks

index.css – App styling

-------------------------------------------------------------

📌 7. Docker Setup (Very Important)

Both backend and frontend have their own Dockerfiles.

📌 Backend Dockerfile (Java)

Uses Eclipse Temurin JDK

Copies the built Spring Boot JAR

Runs it inside a container

📌 Frontend Dockerfile (React + Nginx)

Builds React code

Copies built files to Nginx

Nginx hosts the frontend (port 3000 externally)

📌 docker-compose.yml

This file:

Starts both containers

Maps ports 3000 (frontend) and 8080 (backend)

Creates a shared Docker network

Ensures both apps run together

-------------------------------------------------------------

📌 8. Running Locally With Docker (Production Mode)
👉 Build containers
docker compose build
👉 Start full app
docker compose up
👉 Access locally
Frontend: http://localhost:3000
Backend:http://localhost:8080/tasks
👉 To stop:
docker compose down
-------------------------------------------------------------
📌 9. Railway Deployment (Cloud Hosting)

Both services were deployed separately:

✔ Backend Deployment Steps

Connected GitHub repo

Selected backend folder as root

Added environment variable
PORT=<railway assigned port>
Updated server.port=${PORT:8080}

Railway built & deployed the Dockerfile

Got backend URL (example):https://task-backend-production.up.railway.app
✔ Frontend Deployment Steps

Selected frontend folder as root

Railway detected Nginx Dockerfile

No env vars needed

Updated API base URL inside React to point to backend URL

Got frontend URL (example):https://task-frontend-production.up.railway.app
-------------------------------------------------------------
📌 10. Future Plans (Important for interview)
🚀 Phase 1 – Add AI Summary Helper

Button in UI to “Improve Task Description”

Spring Boot sends text to an AI API (OpenAI / Gemini / etc.)

Response displayed inside popup

🚀 Phase 2 – Move Database to PostgreSQL

Keep tasks saved permanently

Use Railway PostgreSQL service

🚀 Phase 3 – Authentication

Login + Signup

JWT tokens

User-specific tasks
🚀 Phase 4 – Add Analytics Dashboard

How many tasks created per day

Completion rate

Graphs with chart.js

🚀 Phase 5 – Improve UI

Dark mode

Better animations

Responsive design

------------------------------------------------------------

📌 11. What I Learned (Case Study Summary)

This project taught me:

✔ How full-stack systems actually work

Frontend → API → Backend → DB → Docker → Cloud deploy

✔ How to design real folder structures

Both Spring Boot + React

✔ Docker basics

Multi-stage builds, images, containers, compose

✔ Cloud deployment

Railway automatically builds using Dockerfiles

✔ Debugging real issues

CORS, ports, build errors, dependency issues
Confidence to build more complex systems

AI features, Postgres, authentication, microservices

-------------------------------------------------------------

📌 12. How to Contribute (or modify it later)
To modify backend:
cd backend
mvn clean package
docker compose up --build

To modify frontend:
cd frontend
npm install
npm run dev

To redeploy on the Railway:
Just push to GitHub:
git add.
git commit -m "Update"
git push
Railway redeploys automatically.


====================================================================================================
📌 13. Final Notes

This project is simple, clean, expandable, and built with technologies used in real companies.
It is a perfect starter project for:

Full-stack learning

Java developer portfolios

Docker & Cloud practice

Preparing for interviews

Adding AI features

In the future, this README will remind me exactly how everything works.
