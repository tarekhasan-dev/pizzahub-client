# 🍕 PizzaHub

**A modern pizza ordering and vendor management platform.**

PizzaHub is a full-stack web application designed to connect customers, pizza vendors, and administrators through a simple and user-friendly platform.

Customers can explore pizza menus and place orders, vendors can manage their menu items and subscriptions, and administrators can manage platform activities.

## 🌐 Live Demo

- **Frontend:** https://pizzahub-client-mu.vercel.app/
- **Backend API:** https://pizzahub-server-afvu.onrender.com/
- **Client Repository:** https://github.com/tarekhasan-dev/pizzahub-client
- **Server Repository:** https://github.com/tarekhasan-dev/pizzahub-server

## ✨ Key Features

### 👤 Customer
- Browse available pizza items.
- Explore menus and categories.
- View individual pizza details.
- Add items to the shopping cart.
- Manage customer orders.
- Manage profile information.

### 🏪 Vendor
- Access a dedicated vendor dashboard.
- Add, update, and delete menu items.
- Manage pizza listings.
- View vendor statistics.
- Manage Premium subscription.

### 🛡️ Admin
- Access the admin dashboard.
- Review and manage menu items.
- Approve or reject vendor submissions.
- Manage platform activities.

### ⚡ Additional Features
- Responsive user interface.
- Authentication with Better Auth.
- Cart management.
- Loading and error states.
- Reusable UI components.
- Toast notifications.
- Light and dark theme support.
- Animated UI interactions.

*Feature availability depends on the current frontend and backend integration.*

## 🛠️ Technology Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- JavaScript
- Tailwind CSS 4
- Shadcn UI
- Framer Motion
- Lucide React
- Recharts
- Better Auth Client

### Backend
- Node.js
- Express.js
- MongoDB
- Better Auth
- Stripe Checkout
- Stripe Webhooks
- ImgBB API

## 📁 Project Structure

```text
pizzahub-client/
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── cart/
│   │   ├── categories/
│   │   ├── contact/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── menu/
│   │   ├── offers/
│   │   ├── orders/
│   │   ├── profile/
│   │   ├── register/
│   │   └── vendor/
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── dashboard/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── menu/
│   │   ├── orders/
│   │   ├── profile/
│   │   ├── shared/
│   │   └── vendor/
│   │
│   ├── constants/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   └── lib/
│
├── .env.example
├── .gitignore
├── package.json
├── next.config.mjs
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the frontend locally.

### 1. Clone the Repository

```bash
git clone https://github.com/tarekhasan-dev/pizzahub-client.git
```

### 2. Navigate to the Project

```bash
cd pizzahub-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, configure the frontend API URL with your deployed backend address.

```env
NEXT_PUBLIC_API_URL=https://pizzahub-server-afvu.onrender.com
```

The backend has its own environment variables. Configure those separately in the server project.

**Important:** Never commit `.env.local`, API keys, authentication secrets, or Stripe secret keys to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## 💳 Order and Subscription Flow

PizzaHub separates customer orders from vendor subscriptions.

**Customer Orders**
- Customers can place pizza orders through the platform.
- Customer orders are managed through the backend.
- Customer pizza checkout does not use Stripe.

**Vendor Premium Subscription**
- Vendors can subscribe to the Premium plan.
- Stripe Checkout handles subscription payments.
- Stripe Webhooks verify successful payments.
- Premium access is activated only after successful server-side webhook verification.

## 🗄️ Database Structure

The application uses MongoDB.

The four main business collections are:

| Collection | Purpose |
|---|---|
| `users` | Stores user information and roles |
| `menuItems` | Stores pizza menu items |
| `orders` | Stores customer orders |
| `transactions` | Stores subscription transaction records |

Better Auth may also maintain its own authentication-related collections.

## 🔐 Security

- Authentication handled through Better Auth.
- Role-based access control.
- Server-side authorization for protected operations.
- Environment variables for sensitive configuration.
- Stripe webhook verification for subscription activation.

## 👨‍💻 Developer

**Tarek Hasan**

- GitHub: [@tarekhasan-dev](https://github.com/tarekhasan-dev)
- LinkedIn: [tarekhasan-dev](https://linkedin.com/in/tarekhasan-dev)

---

**PizzaHub — Bringing Great Pizza and Great Experiences Together! 🍕**