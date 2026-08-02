# Paradise Nursery Shopping Application

**Project name: Paradise Nursery Shopping Application**

Final project for the *Developing Frontend Apps with React* course. Paradise
Nursery is a React + Redux single-page e-commerce application for an online
plant shop. Users can browse houseplants by category, view details (image, name,
description, price), add plants to a shopping cart, and manage cart quantities
and totals.

## Features

- **Landing page** with the company name and a **Get Started** button (`App.jsx`)
- **Background image** styling for the landing page (`App.css`)
- **About Us** section describing the company (`AboutUs.jsx`)
- **Product listing** with 3 categories, 6 plants each — thumbnail, name, price (`ProductList.jsx`)
- **Add to Cart** buttons that add the item, disable after adding, and increment the cart icon count
- **Navigation bar** on the Product Listing and Cart pages (Home, Plants, Cart) with a live cart-item count
- **Shopping cart** with per-item subtotal, total amount, quantity +/- controls, delete, checkout ("Coming Soon"), and continue shopping (`CartItem.jsx`)
- **Redux state management** for the cart (`CartSlice.jsx`, `store.js`)

## Tech stack

- React 18 (Vite)
- Redux Toolkit + React-Redux

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Project structure

```
src/
  main.jsx         # App entry, wraps App in the Redux <Provider>
  App.jsx          # Landing page + Get Started (Task 4)
  App.css          # Landing page background image (Task 3)
  AboutUs.jsx      # Company info (Task 2)
  ProductList.jsx  # Product listing, categories, add-to-cart, navbar (Task 6)
  CartItem.jsx     # Shopping cart page (Task 7)
  CartSlice.jsx    # Redux slice for the cart (Task 5)
  store.js         # Redux store configuration
```
