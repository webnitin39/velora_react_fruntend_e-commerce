# React + Vite
# Velora – Modern E-Commerce Website

A modern, responsive e-commerce web application built with React and Tailwind CSS. Velora provides a smooth shopping experience with product browsing, search, filtering, cart management, wishlist and a demo checkout flow.

## 🚀 Live Demo

Coming Soon


## 📸 Screenshots

### Home Page
![Velora Home Page](public/screenShots/Home.png)

### Shop Page
![Velora Shop Page](public/screenShots/Shop.png)

### Product Details
![Product Details](public/screenShots/ProductDetails.png)

### Shopping Cart
![Shopping Cart](public/screenShots/Cart.png)

### Checkout
![Checkout](public/screenShots/Checkout.png)


## ✨ Features

### Shopping Experience
- Responsive homepage with hero section.
- Product categories and featured products.
- Product listing and product details pages.
- Product search and category filtering.
- Price filtering and sorting.
- Related products.

### Cart & Wishlist
- Add products to cart.
- Update product quantities.
- Remove products from cart.
- Add and remove wishlist products.
- Cart and wishlist data persistence using localStorage.

### User Interface
- Responsive design for mobile, tablet and desktop.
- Modern navy, gold and cream theme.
- Loading indicators and product skeletons.
- Toast notifications.
- Product reviews stored locally.

### User Pages
- Login and registration UI.
- Forgot password page.
- User profile page.
- Order history.
- Demo checkout experience.

## 🛠️ Technologies Used

- React
- JavaScript
- Tailwind CSS
- React Router DOM
- Vite
- React Icons
- React Hot Toast
- DummyJSON Products API
- Browser localStorage

## 📂 Project Structure

```text
velora/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Home/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd velora
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Create a production build:

```bash
npm run build
```

## 🌐 API

Product data is fetched from the DummyJSON Products API:

https://dummyjson.com/products

## ⚠️ Project Notes

- This project currently uses frontend-only demo authentication.
- Checkout and payment are not connected to a real payment gateway.
- Orders, reviews, cart and wishlist use browser localStorage.
- User data is not connected to a backend database.

## 👨‍💻 Developer

**Nitin Gour**

Frontend Developer | React Developer

## 📄 License

This project is created for learning and portfolio purposes.