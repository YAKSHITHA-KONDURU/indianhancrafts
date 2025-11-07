# Yakshitha - Indian Handmade Products E-Commerce Website

A beautiful, responsive e-commerce website for selling authentic Indian handmade and handicraft products online. Built with React, this platform highlights the richness of Indian culture and traditional art forms while supporting skilled artisans across India.

## Features

- 🏠 **Home Page** - Hero banner, featured products, and category showcase
- 🛍️ **Shop Page** - Product grid with advanced filtering (category, region, price)
- 📦 **Product Details** - Detailed product pages with artisan information
- 🛒 **Shopping Cart** - Full cart functionality with quantity management
- 📖 **About Us** - Mission, values, and impact stories
- 📧 **Contact** - Contact form and social media links
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🎨 **Indian-Inspired Design** - Warm colors (terracotta, mustard, maroon, beige) with traditional motifs

## Tech Stack

- **React 18** - UI library
- **React Router DOM** - Routing
- **CSS3** - Styling with custom design system
- **Google Fonts** - Playfair Display & Poppins

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
yakshitha-project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   └── ProductCard.js
│   ├── context/
│   │   └── CartContext.js
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Shop.js
│   │   ├── ProductDetails.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   └── Cart.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Key Features Explained

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent storage (localStorage)
- Cart total calculation
- Free shipping threshold (₹2000)

### Product Filtering
- Filter by category (Textiles, Home Decor, Jewelry, Art, Eco-Friendly)
- Filter by region (Karnataka, Rajasthan, Odisha, etc.)
- Filter by price range
- Search functionality

### Design Philosophy
- **Colors**: Terracotta (#C85A17), Maroon (#8B4513), Mustard (#FFD700), Beige (#faf8f5)
- **Typography**: Playfair Display for headings, Poppins for body text
- **Patterns**: Subtle Indian motifs in backgrounds
- **Responsive**: Mobile-first approach with breakpoints at 768px and 968px

## Customization

### Adding Products
Edit `src/data/products.js` to add new products. Each product should have:
- id, name, category, region, price
- image URL, description
- artisan name and info

### Changing Colors
Update CSS variables in component CSS files or modify the color values directly.

### Adding Pages
1. Create a new component in `src/pages/`
2. Add route in `src/App.js`
3. Add navigation link in `src/components/Navbar.js`

## Future Enhancements

- User authentication and accounts
- Payment gateway integration
- Order tracking
- Product reviews and ratings
- Wishlist functionality
- Backend API integration
- Admin dashboard

## License

This project is created for educational and commercial purposes.

## Support

For questions or support, please contact us through the Contact page or email: info@yakshitha.com

---

Made with ❤️ for Indian artisans

