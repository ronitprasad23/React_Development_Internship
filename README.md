# Account Management Application

## Project Overview
This project is a React-based web application designed to manage user accounts. It provides a secure and user-friendly interface for users to register, log in, and view their account details.

## Key Features
- **User Authentication**: Secure Login and Registration pages to handle user access.
- **Account Dashboard**: A protected 'Accounts' page that displays user specific information (accessible only after login).
- **Responsive Design**: Built with **Bootstrap 5**, ensuring the application looks good on all device sizes (mobile, tablet, desktop).
- **Global State Management**: Uses **React Context API** (`AuthContext`) to manage authentication state across the application.
- **Client-Side Routing**: Implemented using **React Router v6** for seamless navigation without page reloads.

## Tech Stack
- **Frontend Framework**: [React.js]
- **Routing**: [React Router DOM]
- **Styling**: [Bootstrap]

## Project Structure
```
src/
├── components/      # Reusable UI components (e.g., Navbar)
├── context/         # Context providers (e.g., AuthContext)
├── pages/           # Page components (Login, Register, Accounts)
├── App.js           # Main application component and routing setup
└── index.js         # Entry point of the application
```

## Getting Started

### Prerequisites
Ensure you have **Node.js** and **npm** installed on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd account-management-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
Start the development server:
```bash
npm start
```
The application will open in your browser at `http://localhost:3000`.

