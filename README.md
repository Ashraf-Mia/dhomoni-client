# Dhomoni – Blood Donation Application

## About the Project

Dhomoni is a blood donation platform that connects blood donors with people who need blood. It helps users find donors, create blood donation requests, and manage donation activities.

The main goal of this project is to make blood donation easier and help people find blood donors quickly.

## Live Website

Live URL: https://dhomoni-client.vercel.app
Client Repository:https://github.com/Ashraf-Mia/dhomoni-client
Server Repository:https://github.com/Ashraf-Mia/dhomoni-server

## Key Features

- User registration and login with Better Auth.
- Users can register as blood donors.
- Users can search for blood donors by blood group, district, and upazila.
- Users can create and manage blood donation requests.
- Donors can respond to donation requests.
- Users can view their donation history.
- Admin can manage users and donation requests.
- Admin can block or unblock users.
- Admin can promote users to Admin or Volunteer.
- Volunteers can view all donation requests and update donation status.
- Users can update their profile information.
- Secure role-based access control.
- Funding system with Stripe payment integration.
- AI-powered chatbot for basic blood donation information.
- Responsive design for mobile, tablet, and desktop devices.

## User Roles

### Donor

- Manage personal profile.
- Create blood donation requests.
- View and manage own requests.
- Respond to blood donation requests.

### Volunteer

- View all blood donation requests.
- Update donation request status.

### Admin

- Manage all users.
- Block and unblock users.
- Change user roles.
- Manage all donation requests.
- View application statistics and funding information.

## Technologies Used

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB

### Authentication

- Better Auth
- Role-Based Access Control (RBAC)
- JWT

### Payment

- Stripe

### Other Services

- ImageBB for image uploads.
- AI API for the chatbot.

## Installation and Setup

### 1. Clone the repositories

Clone the client and server repositories separately.

```bash
git clone https://github.com/Ashraf-Mia/dhomoni-client.git
git clone https://github.com/Ashraf-Mia/dhomoni-server.git
```

### 2. Install dependencies

For the client:

```bash
cd dhomoni-client
npm install
```

For the server:

```bash
cd dhomoni-server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in both the client and server directories.

Add the required environment variables according to the project configuration.

Do not share your secret keys or upload your `.env` files to GitHub.

### 4. Run the Development Servers

Start the backend:

```bash
npm run dev
```

Start the frontend:

```bash
npm run dev
```

## Security

- Password-based authentication.
- Protected routes and APIs.
- Role-based permissions.
- Environment variables for sensitive information.
- Server-side validation.
- Secure payment processing with Stripe.

## Future Improvements

- More advanced donor matching.
- Improved donation tracking.
- Additional health and donation information.
- Better reporting and analytics.

## Author

**Ashraf Mia**

- GitHub: https://github.com/Ashraf-Mia
- LinkedIn: https://www.linkedin.com/in/ashraf-mia-795b09443/

---

**Dhomoni – Donate Blood, Save Lives.**

## Credits

- District and upazila data: [nuhil/bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode) (MIT License)
