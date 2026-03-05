# 🌍 Multilingual Recipe Web Application

## 📌 Project Overview
This project is a **Multilingual Recipe Web Application** built using **Next.js**.  
The application allows users to explore different recipes and switch between multiple languages using internationalization (i18n).

The project demonstrates how to build a modern web application with **dynamic routing, static site generation, and multilingual support**.

Users can view recipe details and easily switch between languages while staying on the same page.

---

## ✨ Features

- 🌐 Multilingual support using Next.js i18n
- 📖 Recipe listing page
- 🔍 Dynamic recipe detail pages
- ⚡ Static Site Generation (SSG)
- 🔗 Language switcher
- 📱 Responsive design
- 🐳 Docker support for containerized deployment

---

## 🛠️ Technologies Used

- Next.js
- React
- JavaScript
- HTML5
- CSS3
- Docker

---

## 📂 Project Structure

```
recipe-blog
│
├── pages
│   ├── index.js
│   ├── recipes
│   │   ├── index.js
│   │   └── [slug].js
│
├── components
│   └── LanguageSwitcher.js
│
├── data
│   └── recipes.js
│
├── next.config.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🚀 Installation and Setup

### 1️⃣ Clone the repository

```bash
git clone <repository-url>
cd recipe-blog
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

Open the browser and visit:

```
http://localhost:3000
```

---

## 🐳 Running with Docker

### Build and run the Docker container

```bash
docker compose up --build
```

After the container starts, open:

```
http://localhost:3000
```

---

## 🌍 Internationalization

The project supports multiple languages using **Next.js internationalization (i18n)**.

Supported languages:

- English (en)
- Spanish (es)
- French (fr)

Example routes:

```
/recipes/classic-paella
/en/recipes/classic-paella
/es/recipes/classic-paella
/fr/recipes/classic-paella
```

---

## 🎯 Learning Outcomes

Through this project the following concepts are implemented:

- Next.js dynamic routing
- Static Site Generation (SSG)
- Internationalization (i18n)
- Component-based architecture
- Docker containerization

---

## 👩‍💻 Author

**Bhagyasri Dwarampudi**
