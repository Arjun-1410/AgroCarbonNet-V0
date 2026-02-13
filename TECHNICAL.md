# AgroCarbonNet: Technical Documentation

This document provides a technical overview of the AgroCarbonNet project, including the technology stack, project structure, and installation instructions.

## Technology Stack

### Frontend
- **Framework**: React (specifically initialized via Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Dev Tools**: Nodemon, ts-node

## Project Structure

The project is organized into two main directories:

- `frontend/`: Contains the React application code.
    - `src/components/`: Reusable UI components (ResultCard, RotationAdvisor, etc.).
    - `src/store/`: Zustand store for state management.
    - `src/types/`: TypeScript interfaces and types.
- `backend/`: Contains the Node.js server code.
    - `src/logic/`: Core business logic (farmLogic, rotationData).
    - `src/types/`: Backend-specific types.
    - `src/server.ts`: Entry point for the Express server.

## Installation and Running

To run the project locally, you need to have Node.js and npm installed.

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd AgroCarbonNet
    ```

2.  **Install Dependencies:**
    - Navigate to the `backend` folder and run `npm install`.
    - Navigate to the `frontend` folder and run `npm install`.

3.  **Start the Servers:**
    - In the `backend` folder, run:
      ```bash
      npm run dev
      ```
      (This starts the backend on port 3000)

    - In the `frontend` folder, run:
      ```bash
      npm run dev
      ```
      (This starts the frontend on port 5173 by default)

4.  **Access the Application:**
    - Open your browser and go to `http://localhost:5173`.

## Completed Tasks

Below is a list of key technical tasks completed to date:

- [x] **Project Initialization**: Set up the basic React and Node.js structure.
- [x] **Backend Logic Refactoring**: Separated core logic into dedicated modules (`farmLogic.ts`, `rotationData.ts`).
- [x] **API Integration**: Integrated OpenMeteo for real-time weather data.
- [x] **Frontend Components**: Developed interactive components like `RotationAdvisor` and `WeatherCard`.
- [x] **Store Implementation**: Implemented Zustand for global state management (`useFarmStore.ts`).
- [x] **Server Configuration**: Added `start` and `dev` scripts to the backend `package.json` to ensure smooth startup.
- [x] **End-to-End Verification**: Verified that both frontend and backend servers communicate correctly and the application is functional.
