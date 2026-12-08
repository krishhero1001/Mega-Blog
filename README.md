 Mega Blog Application

A full-stack blogging platform built with **React**, **Tailwind CSS**, and **Appwrite**. Users can create accounts, manage their profiles, and publish, edit, or delete rich blog posts with role-based access control.

---
 Features

* **Authentication & Authorization:** Secure user registration, login, logout, and protected routes powered by Appwrite Auth.
* **User Profiles:** Create and manage personal author profiles.
* **Full CRUD for Blog Posts:** Create new articles, update existing posts, and delete posts you own.
* **Rich Text & Media Support:** Write formatted content and upload featured cover images via Appwrite Storage.
* **Responsive Design:** Clean, mobile-first UI styled with Tailwind CSS.

---

## Tech Stack

* **Frontend:** React (Vite), Tailwind CSS, React Router, React Hook Form
* **Backend as a Service (BaaS):** Appwrite (Authentication, Databases, Storage)
* **Tooling:** ESLint, Vite

---

## Project Structure

```text
├── public/              # Static assets
├── src/                 # Application source code (components, pages, Appwrite config, store)
├── .env                 # Local environment variables (ignored in Git)
├── .env.sample          # Template for required environment variables
├── index.html           # Entry HTML file
├── package.json         # Project dependencies and scripts
└── vite.config.js       # Vite configuration
