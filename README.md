# Smart Event Booking – Frontend

A modern, responsive event booking platform built with **React.js and Vite**. Users can explore events, book tickets and manage bookings, while organizers and administrators can manage events and platform activities through role-based dashboards.

## Features

### Authentication
- User registration and login
- Forgot password functionality
- Password reset using a token
- Protected routes and role-based access
- Logout functionality

### User
- User dashboard
- Browse published events
- View event details
- Book event tickets
- View booking history
- Manage booking cancellations

### Organizer
- Organizer dashboard
- Create and manage events
- View personal events
- Edit event details
- Manage event publishing workflow

### Admin
- Admin dashboard
- Manage events
- Create and edit events
- Manage users
- View and manage bookings

### UI and Experience
- Responsive design
- Navigation and footer components
- Role-based navigation
- Loading and error states
- Mobile-friendly layouts

## Tech Stack

- React.js
- Vite
- React Router DOM
- Axios
- JavaScript
- HTML5
- CSS3
- REST API integration

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── ManageBookings.jsx
│   │   │   ├── ManageEvents.jsx
│   │   │   └── ManageUsers.jsx
│   │   ├── organizer/
│   │   │   ├── OrganizerDashboard.jsx
│   │   │   ├── OrganizerLayout.jsx
│   │   │   └── MyEvents.jsx
│   │   ├── user/
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── UserEvents.jsx
│   │   │   ├── UserEventDetails.jsx
│   │   │   └── UserLayout.jsx
│   │   ├── Events.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── ResetPassword.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gajendrapise90-source/smart-event-booking-frontend.git
```

### 2. Navigate to the project

```bash
cd smart-event-booking-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the backend API

Make sure the backend server is running and configure the API base URL in:

```text
src/services/api.js
```

### 5. Start the development server

```bash
npm run dev
```

Open the URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Application Routes

| Module | Routes |
|---|---|
| Public | `/events`, `/events/:id` |
| Authentication | `/login`, `/register` |
| Password | `/forgot-password`, `/reset-password/:token` |
| User | `/user/dashboard`, `/user/events`, `/user/my-bookings` |
| Organizer | `/organizer/dashboard`, `/organizer/events`, `/organizer/my-events` |
| Admin | `/admin/dashboard`, `/admin/events`, `/admin/users`, `/admin/bookings` |

Additional create and edit event routes are available in the organizer and admin modules.

## Backend Integration

The frontend communicates with the Smart Event Booking backend through REST APIs using Axios.

- JWT-based authentication
- Event listing and details
- Ticket booking
- Booking history
- Booking cancellation
- Event and user management

## Backend Repository

https://github.com/gajendrapise90-source/smart-event-booking-backend

## Frontend Repository

https://github.com/gajendrapise90-source/smart-event-booking-frontend

## Author

**Gajendra Pise**

Smart Event Booking – MERN Stack Project