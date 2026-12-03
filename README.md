# Herman Photography — MERN Stack Website Transformation

A complete MERN (MongoDB, Express.js, React, Node.js) transformation of **Herman Photography** (`hermanphotos.com`) adopting the editorial visual architecture, typography, spacing, and interactions of **Mango Studios** (`mangostudios.com`).

## Architecture

- **Frontend (`client/`)**: React 18, Vite, React Router DOM, Axios, Framer Motion, React Helmet Async, Lucide React.
  - Fonts: `Bodoni Moda` (display editorial serif), `EB Garamond` (editorial body), `Open Sauce Sans` (UI/headings/kickers/buttons).
  - Assets: All original Herman Photography logos and 270+ wedding, engagement, and destination photographs downloaded locally under `client/public/assets/images/`.
- **Backend (`server/`)**: Node.js, Express.js, MongoDB + Mongoose, Helmet, CORS, Express Validator, Rate Limiting, Nodemailer.
  - Auto-seeds MongoDB collections (`PortfolioProject`, `InvestmentPackage`, `Testimonial`) on first boot when empty.
  - Stores contact form submissions in `ContactInquiry` and dispatches notifications via configurable SMTP (or JSON preview mode when SMTP credentials are omitted).

## Routes Implemented

- `/` (`/home`) — Transformed editorial homepage
- `/about` — Meet Herman, biography, customized services, My Fav Things
- `/portfolio` (`/wedding-photography-portfolio`) — Portfolio overview & couple stories
- `/weddings-portfolio` (`/wedding-portfolio`, `/wedding-portfolio-gallery`, `/wedding-gallery`) — Weddings portfolio + full lightbox gallery
- `/engagement-portfolio` (`/engagement-portfolio-gallery`) — Engagement portfolio + gallery
- `/destination-weddings-portfolio` — Destination weddings portfolio + gallery
- `/stories/:slug` — Dynamic individual couple & wedding story pages
- `/investments-top` (`/investments`) — Toronto Wedding, Destination Wedding & Pre-Wedding packages
- `/kind-words-1` & `/kind-words-1/:slug` — Client testimonials (Vanessa & Justin, Angel & Vincent)
- `/contact` — Functional inquiry form connected to Express & MongoDB
- `/search` — Search across stories and packages

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```
2. **Configure environment**:
   Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` (defaults to `mongodb://127.0.0.1:27017/herman_photography`) and optional SMTP credentials.
3. **Start MongoDB** (if not running as a service):
   ```bash
   mongod --dbpath ./data/db
   ```
4. **Seed database** (optional—also runs automatically on server startup if collections are empty):
   ```bash
   npm run seed --prefix server
   ```
5. **Run development servers**:
   - Backend API (`http://localhost:5000`):
     ```bash
     npm run dev:server
     ```
   - Frontend Vite (`http://localhost:5173`):
     ```bash
     npm run dev:client
     ```
6. **Production build**:
   ```bash
   npm run build
   npm start
   ```
"# herman-photography" 
