# Summer Frontend

Frontend for the **Summer** web application by **Concapps** -- a marketing and portfolio website built with React.

## Tech Stack

- **React 19** with React Router DOM
- **Custom CSS** with CSS variables for theming
- **Dark / Light theme** toggle (persisted in localStorage)
- **Responsive design** (desktop, tablet, and mobile)

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- The [summer-backend](../summer-backend/) server running (needed for the contact form)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Summer-main
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the backend

The contact form sends data to `http://localhost:5000/api/contact`. Make sure the backend is running first:

```bash
cd ../summer-backend
npm install
npm run dev
```

See the [backend README](../summer-backend/README.md) for full setup instructions (MongoDB, environment variables, etc.).

### 4. Start the frontend

```bash
cd ../Summer-main
npm start
```

The app opens at **http://localhost:3000** in your browser.

## Available Scripts

| Command           | Description                                |
| ----------------- | ------------------------------------------ |
| `npm start`       | Run the app in development mode on port 3000 |
| `npm run build`   | Create an optimized production build        |
| `npm test`        | Run tests with Jest                         |

## Pages and Features

### Navigation Bar
- Fixed header with logo and links (Home, Discover, Gallery, Contact)
- Dark/Light theme toggle button
- Hamburger menu on mobile screens

### Hero Section
- Full-width hero image

### Discover Section
- Two alternating text-and-image blocks showcasing the company
- Call-to-action buttons

### Gallery Section
- Portfolio grid with 6 images in a masonry-style layout
- Hover effects with overlay labels (Nature, Growth, Life, Adventure, Freedom, Future)
- "View All" button
- Always uses dark styling regardless of theme

### Contact Form
- Fields: First Name, Email, Message
- Submits to the backend API (`POST /api/contact`)
- Shows success or error feedback after submission

### Footer
- Company address, phone, fax, and email
- Social media links (Facebook, Twitter, Pinterest, Instagram)

## Theme System

The app supports **Light** and **Dark** themes:

- Toggle via the button in the navigation bar
- Preference is saved to `localStorage` and restored on reload
- Implemented with CSS variables and a `data-theme` attribute on `<html>`

## Project Structure

```
Summer-main/
├── public/
│   └── index.html            # HTML template
├── src/
│   ├── App.js                # Main component with routing and theme provider
│   ├── App.css               # All main styles and CSS variables
│   ├── ThemeContext.js        # React Context for dark/light theme
│   ├── index.js              # React entry point
│   ├── Pages/
│   │   ├── Landing.js        # Main landing page (combines all sections)
│   │   ├── Image.js          # Hero section
│   │   ├── Ontdek.js         # Discover sections
│   │   ├── Concapps.js       # Gallery/Portfolio section
│   │   └── Contact.js        # Contact form
│   ├── Component/
│   │   ├── Header.js         # Navigation bar
│   │   └── Footer.js         # Footer
│   └── assets/               # Images and icons
└── package.json
```

## Running the Full Project

To run the complete Summer application:

1. **Start MongoDB** (must be running for the backend)
2. **Start the backend**:
   ```bash
   cd summer-backend
   npm run dev
   ```
3. **Start the frontend** (in a separate terminal):
   ```bash
   cd Summer-main
   npm start
   ```
4. Open **http://localhost:3000** in your browser
