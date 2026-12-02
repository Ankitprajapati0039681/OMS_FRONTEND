# OMS frontend
Requires Node.js 20+.
1. Start the backend first.
2. Run `npm install`.
3. Copy `.env.example` to `.env` if you need to change the API URL (default http://localhost:5000/api).
4. Run `npm run dev` and open http://localhost:5173.
5. Sign in using the admin email and password in the backend .env.

Production build: `npm run build`. Serve dist with SPA fallback to index.html. Configure backend FRONTEND_URL to match your actual frontend origin. Reports download an Excel workbook from the authenticated API. Currency is INR. Demo stores JWT in localStorage; for production use a hardened authentication design and HTTPS.

## Modular architecture
Frontend: src/modules contains feature pages; src/components holds reusable UI and layout, src/hooks holds API/data hooks, src/context holds authentication, and src/App.jsx defines routes.
Existing payment, report and ticket flows are preserved. The standalone Production page is removed; Start order and Mark ready actions are available in Order list.

## Products
Open Products in the sidebar, click Add product, enter a SKU, name, category, price and optionally upload an image. Products supports editing, deleting, search, category filters, table/card views and pagination (12 per page). Book order uses a six-item paginated picker and a separate order details form with a persistent selection. Deleting a product does not delete historical orders. VITE_API_URL should end in /api; images are served from the same backend origin. One product per order is retained from the original demo.

## Enhanced order workflow
Select a product and payment method when booking. Open Order list and select Pay online to launch Razorpay Checkout, or Record payment for an offline receipt. Refresh payment after a delayed capture. Details displays the order's saved product description and payment reference. Dashboard includes charts and collected/outstanding values. Payment credentials belong only in the backend `.env`.
