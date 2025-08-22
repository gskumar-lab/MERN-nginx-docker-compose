# MERN Stack - Nginx Implementation using Docker Compose

![Banner](./banner.jpg)

This project demonstrates a **MERN Stack application** deployed using **Docker Compose** with **Nginx** for serving the frontend, reverse proxying, and load balancing across multiple backend instances.

---

## 🚀 Features
- **Frontend (React + Vite)** served by Nginx
- **Backend (Express + Node.js)** behind Nginx reverse proxy
- **Load balancing** across multiple backend replicas
- **MongoDB** as the database
- **CRUD functionality** fully supported
- Example endpoint `/api/whoami` shows which backend handled the request

---

## 🏗️ Architecture

```
         ┌──────────┐
         │  Client  │
         └─────┬────┘
               │
               ▼
         ┌──────────┐
         │  Nginx   │  (Frontend + Reverse Proxy + Load Balancer)
         └─────┬────┘
 ┌─────────────┼─────────────┐
 ▼             ▼             ▼

┌───────┐     ┌───────┐     ┌───────┐
│ API 1 │     │ API 2 │ ... │ API N │   (Express.js servers)
└───────┘     └───────┘     └───────┘
               │
               ▼
         ┌─────────┐
         │ MongoDB │
         └─────────┘

```

---

## 📂 Project Structure

```bash
MERN-nginx-docker-compose/
│
├── backend/                 # Express backend
│   ├── Dockerfile           #
│   ├── db/
│   │   └── connection.js
│   ├── routes/
│   │   └── record.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/                # React + Vite frontend
│   ├── Dockerfile           # Multi-stage build (Node → Nginx)
│   ├── nginx/
│   │   └── frontend.conf    # Nginx reverse proxy + load balancing
│   ├── cypress/             # Cypress e2e tests
│   │   ├── fixtures/
│   │   │   └── example.json
│   │   ├── integration/
│   │   │   └── endToEnd.spec.js
│   │   ├── plugins/
│   │   │   └── index.js
│   │   └── support/
│   │       ├── commands.js
│   │       └── index.js
│   ├── cypress.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── App.jsx
│   │   ├── assets/
│   │   │   └── mongodb.svg
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Record.jsx
│   │   │   └── RecordList.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── docker-compose.yaml       # Nginx + load balancing setup
├── readme.md
└── banner.png                # Project banner for GitHub


````

---

## ⚙️ Setup & Usage

### 1️⃣ Clone the repo
```bash
git clone https://github.com/gskumar-lab/MERN-nginx-docker-compose.git
cd MERN-nginx-docker-compose
````

### 2️⃣ Build & start services

```bash
sudo docker compose up --build
```

### 3️⃣ Access the app

* Frontend: [http://localhost](http://localhost)
* API test: [http://localhost/api/whoami](http://localhost/api/whoami)
* MongoDB: `mongodb://localhost:27017/mydatabase`

---

## 🔍 Verifying Load Balancing

Every time you refresh the frontend, you’ll see which backend responded:

* In **UI Navbar** → *Backend: api1 / api2 / api3*
* In **browser console**:

  ```
  Connected to backend: api2
  ```

Stop one backend container:

```bash
sudo docker stop api1
```

Requests will still succeed via the other replicas.

---

## 🛠️ Development Notes

* For local dev, you can still run `npm run dev` inside `frontend/` or `backend/` directly.
* In production, Nginx serves the built React app and proxies API calls.
* To add more backend replicas:

  1. Copy an `api` service block in `docker-compose.nginx.yml`
  2. Add the new backend to `nginx/frontend.conf` under `upstream backend_pool`

---

## 📌 Tech Stack

* **MongoDB** - Database
* **Express.js** - Backend framework
* **React.js + Vite** - Frontend
* **Node.js** - Runtime
* **Nginx** - Reverse proxy + Load balancer
* **Docker Compose** - Orchestration

---

