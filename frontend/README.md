# Wholesale Management System - Frontend

React frontend application for wholesale business management.

## Features

- 🌓 Dark/Light mode toggle
- 📊 Dashboard with real-time metrics
- 📦 Product management
- 👥 Trader (supplier/customer) management
- 📄 Purchase & Sale invoices with auto GST calculation
- 💳 Payment tracking
- 📈 Inventory management with FIFO tracking
- 📋 Trader account statements
- 📱 Fully responsive design

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router v6
- Axios
- Lucide React (icons)
- Date-fns

## Installation

```bash
npm install
```

## Configuration

Create `.env` file:

```
VITE_API_URL=http://localhost:5000/api
```

## Development

```bash
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
```

## Deployment

### Deploy on Vercel

1. Push to GitHub
2. Import repository in Vercel
3. Add environment variable: `VITE_API_URL=https://your-backend-url.up.railway.app/api`
4. Deploy!

## Features Overview

### Dashboard
- Real-time business metrics
- Quick action buttons
- Low stock alerts

### Products
- Add/Edit/Delete products
- HSN code and GST rate management
- Category-wise organization

### Traders
- Manage suppliers and customers
- View account statements
- Outstanding tracking

### Invoices
- Create purchase invoices (creates inventory)
- Create sale invoices (FIFO deduction, auto margin)
- View invoice details
- Filter by type and status

### Payments
- Record payments
- Track payment history
- Multiple payment methods

### Inventory
- Real-time stock levels
- Stock value calculation
- Low stock alerts

## Dark Mode

Toggle between light and dark themes using the button in the sidebar. Preference is saved in localStorage.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
