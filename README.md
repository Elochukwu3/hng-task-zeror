# stage 0 Task: Build a Dynamic Profile Endpoint

This is a RESTful API built with **Node Js**, **Express**, and **Typescript**  for HNG Internship Stage 0 backend task. This exposes a `\me` endpoint  which returns a response containing:
-static user profile details
-dynamically fetched data from the cat api
-A real-time UTC Format

## Project Structure

├── src
│ ├── constants
│ │ └── data.ts
│ │ └── statusMsg.ts
│ ├── routes
│ │ └── profile.ts
│ ├── utils
│ │ └── fetchCat.ts
│ ├── app.ts
├── .env
├── tsconfig.json
└── README.md

## Get Started 

### Clone the repository
``` git clone <repository-url>

 cd stage-zero
