# Student Management System: B-Tree Indexing

![React](https://img.shields.io/badge/Frontend-ReactJS-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=flat-square&logo=node.js)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-323330?style=flat-square&logo=javascript)

This project simulates the core mechanisms of Database Management Systems (DBMS) by implementing a **B-Tree** data structure for efficient indexing and data retrieval.

## Key Features

- **B-Tree Implementation:** Fully implemented B-Tree in JavaScript with self-balancing `Insert`, `Search`, and `Delete` operations.
- **Primary Indexing:** Utilizes Student ID as the primary key for unique indexing.
- **Secondary Indexing:** Supports non-unique searches by Full Name using a second B-Tree index.
- **Data Visualization:** Real-time UI updates with tree visualization and student data table.

## Tech Stack

- **Frontend:** ReactJS, Vite, Bootstrap 5, React-Icons, React-Toastify.
- **Backend:** Node.js, Express.
- **Data Structures:** B-Tree.

## Project Structure

```text
├── backend/
│   ├── models/
│   │   └── BTree.js          # Core B-Tree algorithm implementation
│   ├── services/
│   │   └── studentDatabase.js # Database service managing main table & indices
│   └── server.js            # Express server and API routes
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── studentApi.js  # API integration with backend
│   │   ├── components/
│   │   │   ├── ControlPanel.jsx
│   │   │   ├── StudentTable.jsx
│   │   │   └── TreeVisualizer.jsx
│   │   ├── App.jsx           # Main application layout
│   │   ├── main.jsx          # React entry point
│   │   └── styles.css        # Global styles
│   └── vite.config.js        # Vite configuration for React
└── README.md
```

## Getting Started

### 1. Running the Backend (Express)
Open a terminal and navigate to the project root:

```bash
cd student-btree-management-project
npm install
npm start
```

The backend will run at `http://localhost:3001`.

### 2. Running the Frontend (React + Vite)
In case you want to run the frontend separately during development, open a new terminal and run:

```bash
cd student-btree-management-project/frontend
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

### 3. Running the Full App Together
From the project root, the `npm start` command already builds the frontend and launches the backend:

```bash
cd student-btree-management-project
npm start
```

Open `http://localhost:3001` in your browser.

## Usage

- Add a new student from the control panel.
- Search by Student ID or Full Name.
- Delete a student by entering their ID.
- Switch tabs to view the student table or the B-Tree visualizer.

## Notes for GitHub

- Include both `backend/` and `frontend/` folders.
- Do not commit `node_modules/`.
- Add this `README.md` so users know how to install and run the project.
- If you upload the repo to GitHub, the commands above should work after cloning.

## Example GitHub Run Commands

```bash
git clone https://github.com/<your-username>/student-btree-management-project.git
cd student-btree-management-project
npm install
npm install --prefix frontend
npm run build:frontend
npm start
```

## Conclusion

This project demonstrates a full-stack student management system using B-Tree indexes for efficient search and dynamic visualization. It is ready to deploy and share on GitHub with clear instructions for running locally.
