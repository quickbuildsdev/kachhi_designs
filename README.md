# KachhiDesign – Online Store (Buyer side) · React + MUI + Node

## Run (development) – two terminals
Terminal 1 (backend):
    cd backend
    npm install
    copy .env.example .env      (Mac/Linux: cp .env.example .env)
    npm start                   -> API on http://localhost:5000
Terminal 2 (frontend):
    cd frontend
    npm install
    npm run dev                 -> open http://localhost:5173

## Run (production, one server)
    cd frontend && npm install && npm run build
    cd ../backend && npm install && npm start   -> http://localhost:5000

## Payment
- No Razorpay keys in backend/.env  -> DEMO mode: an in-app practice payment page (UPI / Card / Net banking), no real money.
- With RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET -> real Razorpay checkout; signature verified on the server.

## Products, banners, images
- Products: backend/products.js (name, mrp, discount %, sizes, attributes). Final price = mrp - discount%.
- Photos: put files in frontend/public/images/ and set image: "/images/saree1.jpg" on the product.
- Home banners: BANNERS in frontend/src/components.jsx. Categories: CATS in frontend/src/lib.jsx.
- Delivery charge: DELIVERY_CHARGE in backend/server.js (100).

## Pages
Home (banners, price deals, categories, deals, category sections) · Shop (filter/search/sort) · Product · Cart · Checkout · Payment · Success · Orders · Wishlist · Login/Sign up
