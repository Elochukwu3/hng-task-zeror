
# stage 0 Task: Build a Dynamic Profile Endpoint

This is a RESTful API built with **Node Js**, **Express**, and **Typescript**  for HNG Internship Stage 0 backend task. This exposes a `\me` endpoint  which returns a response containing:
-static user profile details
-dynamically fetched data from the cat api
-A real-time UTC Format


## Table of Contents

- [Project Structure](#️-directory-structure)
- [Endpoint Overview](#-endpoint-overview)
- [Installation](#️-installation)
- [Tech Stack](#-tech-stack)
- [Final Note](#-final-note)
---

##  Directory Structure

```

├── src
│   ├── constants
│   │   ├── data.ts           
│   │   └── statusMsg.ts     
│   ├── routes
│   │   └── profile.ts        
│   ├── utils
│   │   └── fetchCat.ts       
│   └── app.ts               
├── .env                      
├── tsconfig.json             
└── README.md                

````

---

## Endpoint Overview

### GET `/me`

Returns a JSON response like this:

```json
{
  "status": "success",
  "user": {
    "email": "oguajuromauld5@gmail.com",
    "name": "Romauld Elochukwu",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-16T22:53:53.228Z",
  "fact": "Cats have five toes on their front paws, but only four on the back ones."
}
````

### Fallback Response (if Cat Fact API fails)

```json
{
  "status": "success",
  "user": {
    "email": "useremaiil@example.com",
    "name": "username",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-16T22:53:53.228Z",
  "fact": "Could not fetch cat fact at the moment."
}
```

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repo-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and define:

```env
API_URL=https://catfact.ninja/fact
EMAIL=<user email>
NAME=<user name>
STACK=<user stack>
PORT=3000
```

### 4. Start the server

```bash
npm run dev   (For development)
# or
npm run build && npm start  (for production)
```

Your server will be up at:
 `http://localhost:3000/me`

---

## Tech Stack

* **Node.js**
* **Express**
* **TypeScript**
* **Cat Facts API** (external data source)
* **express-rate-limit** (for basic security)

## Final Note

Thanks for checking out my project!
Feel free to fork, clone, or reach out if you have questions.

