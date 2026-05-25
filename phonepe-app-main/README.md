# PhonePe App Clone

A full-stack Fintech application inspired by PhonePe, built with a **React** Frontend and a **Spring Boot** Backend. This project features user authentication, wallet balance management, and secure money transfers to UPI IDs or phone numbers.

## 🚀 Features

- **User Authentication:** Login system using a phone number or UPI ID.
- **Wallet Management:** View your current wallet balance and add money to your wallet.
- **Money Transfers:** Send money seamlessly to other users via their UPI ID.
- **Live Transactions:** Backend handles simulated payment flows securely and reliably.

---

## 💻 Tech Stack

### Frontend
- **React.js** (Functional Components, Hooks)
- **Node.js** & **npm**
- Vanilla CSS / Styled Components

### Backend
- **Java 17**
- **Spring Boot** 
  - Spring Web
  - Spring Data JPA
- **MySQL** (Relational Database for user and transaction data)
- **Swagger UI** for API documentation 

---

## 📂 Project Structure

```text
phonepe-app/
├── Backend/                 # Spring Boot Application
│   ├── src/                 # Java source code & backend logic
│   └── pom.xml              # Maven dependencies
└── Frontend/                # React Frontend Application
    └── phonepay_frontend/   # Source files (Components, CSS, assets)
        ├── src/             
        └── package.json     # npm dependencies
```

---

## 🛠 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+ recommended for Frontend)
- [Java Development Kit (JDK) 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [Maven](https://maven.apache.org/)
- [MySQL Server](https://dev.mysql.com/downloads/)

---

## 🏃‍♂️ Running the Application Locally

### 1. Start the Backend

The backend server runs on `http://localhost:8080`.

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Configure your MySQL database credentials in `application.properties` (or `application.yml`).
3. Run the Spring Boot app using Maven:
   ```bash
   # On Windows
   .\mvnw.cmd spring-boot:run
   
   # On Mac/Linux
   ./mvnw spring-boot:run
   ```
4. Access the API documentation via Swagger UI: `http://localhost:8080/swagger-ui.html`

### 2. Start the Frontend

The frontend development server runs on `http://localhost:3000`.

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd Frontend/phonepay_frontend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

*(Note: The frontend `package.json` includes `"proxy": "http://localhost:8080"` to handle CORS and API requests seamlessly during development).*

---

## 🔌 Core API Endpoints

The backend exposes several key REST endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate the user |
| `POST` | `/api/auth/logout` | Clear user session |
| `GET`  | `/api/user/profile` | Get user details and current balance |
| `POST` | `/api/wallet/add-money` | Add funds to the connected wallet |
| `POST` | `/api/transaction/send` | Send money to a target UPI ID |

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/harsharb-07/phonepe-app/issues).
