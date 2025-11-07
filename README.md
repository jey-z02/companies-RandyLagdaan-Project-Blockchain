# 🪙 Simple Blockchain Application

[![Laravel](https://img.shields.io/badge/Laravel-12.x-red?logo=laravel&logoColor=white)](https://laravel.com/)
[![React](https://img.shields.io/badge/React-18.x-blue?logo=react&logoColor=white)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15.x-blue?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A minimal yet powerful **Blockchain implementation** built using **Laravel 12**, **PostgreSQL**, and **ReactJS** — featuring transaction management, block mining, and real-time chain validation.

---

## 🚀 Features

✅ Transaction creation and management  
⛏️ Proof-of-Work block mining  
🧱 Blockchain validation  
🔒 Tampering detection  
🖥️ Interactive React frontend  

---

## 🧩 Tech Stack

| Layer | Technology |
| :---- | :---------- |
| **Backend** | Laravel 12, PostgreSQL |
| **Frontend** | ReactJS |
| **Containerization** | Docker (PostgreSQL container) |

---

## ⚙️ Installation Guide

### 🖥️ Backend Setup (Laravel 12)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/blockchain-app.git
   cd blockchain-app
   ```

2. **Install dependencies**
   ```bash
   composer install
   ```

3. **Copy the environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env` file**
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=blockchain_db
   DB_USERNAME=postgres
   DB_PASSWORD=yourpassword
   ```

5. **Run migrations**
   ```bash
   php artisan migrate
   ```

6. **Start the server**
   ```bash
   php artisan serve
   ```
   👉 The backend runs at **http://127.0.0.1:8000**

---

### 🌐 Frontend Setup (React)

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```
   👉 The frontend runs at **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
| :------ | :-------- | :----------- |
| `POST` | `/api/transaction` | Create a new transaction |
| `GET` | `/api/transactions/pending` | View all pending transactions |
| `POST` | `/api/block/mine` | Mine a new block |
| `GET` | `/api/blocks` | Retrieve all blocks |
| `GET` | `/api/blockchain/validate` | Validate the blockchain integrity |

---

## 🗂️ Project Structure

```
blockchain-app/
├── app/
│   ├── Http/Controllers/Api/
│   ├── Models/
│   └── Services/
├── database/migrations/
├── routes/api.php
├── frontend/
│   └── src/
│       ├── components/
│       └── api/
└── README.md
```

---

## 🧠 How It Works

1. **Create a transaction** ➜ added to the pending pool  
2. **Mine a block** ➜ proof-of-work executed & block appended  
3. **Validate blockchain** ➜ ensures hash integrity & detects tampering  

---

## 🐳 Docker Support (Optional)

Run PostgreSQL in a Docker container:
```bash
docker run --name blockchain-db   -e POSTGRES_PASSWORD=yourpassword   -p 5432:5432 -d postgres
```

---

## 👨‍💻 Author

**YADAYADA (lachel03)**  
💼 [GitHub Profile](https://github.com/lachel03)  
📄 Licensed under the [MIT License](LICENSE)

---

## 🪪 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute it.  

> “A blockchain is only as strong as its weakest hash 🔗.”

---

⭐ **If you like this project, give it a star on GitHub!**
