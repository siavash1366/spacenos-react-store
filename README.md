Nexa Store — React E-commerce Portfolio

A responsive e-commerce frontend built with React, Tailwind CSS, and Vite as a portfolio project for junior frontend / React developer applications.

Live Demo

https://spacenos-react-store.vercel.app

GitHub Repository

https://github.com/siavash1366/spacenos-react-store

Overview

Nexa Store is a modern, responsive e-commerce frontend that demonstrates practical React development skills including API integration, reusable component architecture, state management, filtering, sorting, persistent cart state, and responsive UI design.

Product data is loaded dynamically from the DummyJSON REST API.

The project is designed as a frontend portfolio project and does not process real payments.

Key Features
Responsive mobile-first interface
Live product data from a REST API
Product search
Category filtering
Product sorting
Shopping cart
Quantity controls
Remove items from cart
Dynamic subtotal calculation
Persistent cart using localStorage
Loading skeletons
API error handling
Retry state
Accessible form labels and controls
Reusable React components
Responsive cart drawer
Production deployment on Vercel
What This Project Demonstrates
React
Component-based architecture
Reusable UI components
Custom React hooks
State management with useState
Side effects with useEffect
Performance optimization with useMemo
Function memoization with useCallback
API Integration
REST API requests
JSON data handling
Loading states
Error states
Retry functionality
Rendering API-driven product data
Frontend Development
Responsive layouts
Mobile-first design
Search and filtering logic
Sorting logic
Shopping cart state
Persistent client-side storage
Accessible controls
Modern UI composition
Tech Stack
React 19
Vite 8
Tailwind CSS 4
JavaScript
HTML5
CSS3
DummyJSON REST API
Git / GitHub
Vercel
Project Structure
spacenos-react-store/
│
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductSkeleton.jsx
│   │
│   ├── hooks/
│   │   ├── useCart.js
│   │   └── useProducts.js
│   │
│   ├── lib/
│   │   └── format.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── INTERVIEW-NOTES.md
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
REST API

Products are loaded from:

https://dummyjson.com/products?limit=24

DummyJSON is used only as sample portfolio data.

No real customer, order, or payment information is processed.

Run Locally
Prerequisites

Install Node.js:

Node.js 20.19+ or 22.12+
Clone the repository
git clone https://github.com/siavash1366/spacenos-react-store.git

Enter the project directory:

cd spacenos-react-store

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local URL displayed by Vite, typically:

http://localhost:5173
Production Build

Create an optimized production build:

npm run build

Preview the production build locally:

npm run preview
Deployment

The production version is deployed on Vercel.

Live application:

https://spacenos-react-store.vercel.app

The Vercel project is connected to the GitHub repository, allowing new commits pushed to the production branch to be deployed automatically.

Shopping Cart Persistence

Cart state is stored using browser localStorage.

This means products added to the cart remain available after refreshing the page.

The cart supports:

Add product
Increase quantity
Decrease quantity
Remove product
Clear cart
Dynamic subtotal calculation
Responsive Design

The interface is designed to work across:

Desktop
Laptop
Tablet
Mobile devices

The layout uses a mobile-first responsive approach.

Current Limitations

This is a frontend portfolio application.

The following features are intentionally not implemented yet:

Real checkout
Payment processing
User accounts
Backend database
Order management
Inventory synchronization
Planned Improvements

Future improvements may include:

Product detail pages
React Router
API-backed search
Pagination
Firebase authentication
User accounts
Favorites / wishlist
Unit tests
Component tests
Shopify Liquid mini-demo
Advanced product filtering
Improved accessibility testing
Performance optimization
Purpose

This project was created to demonstrate practical frontend development skills for React / frontend developer opportunities, including:

React development
REST API integration
Responsive UI development
State management
Git / GitHub workflow
Production deployment
Author

Siavash

GitHub:
https://github.com/siavash1366
