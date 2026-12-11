🛒 ShopLedger – Shop Management System

ShopLedger is a web-based shop management system developed using Node.js, JavaScript, HTML, CSS, and JSON. It helps manage products, customers, orders, inventory, billing, and shop-related operations in one place.

🚀 Features

- 📦 Product Management – Manage product details, categories, prices, and stock.
- 👥 Customer Management – Maintain customer information.
- 🛍️ Order Management – Manage customer orders.
- 📊 Inventory Management – Track stock availability and reorder levels.
- 🧾 Invoice Management – Generate and manage invoices.
- 💰 GST & Tax Management – Handle GST-related calculations.
- 📈 Reports – View business and sales reports.
- 💵 Pricing Management – Manage product pricing.
- 🎟️ Coupon Management – Manage discount coupons.

🛠️ Technologies Used

Technology| Purpose
Node.js| Backend runtime
JavaScript| Application logic
HTML5| Frontend structure
CSS3| Styling
JSON| Data storage

📁 Project Structure

ShopLedger/
│
├── data/
│   └── db.json
│
├── lib/
│   ├── coupons.js
│   ├── dates.js
│   ├── inventory.js
│   ├── invoice.js
│   ├── ledger.js
│   ├── orders.js
│   ├── pricing.js
│   ├── reports.js
│   ├── store.js
│   └── tax.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
│
├── routes/
│   ├── customers.js
│   ├── orders.js
│   ├── products.js
│   └── reports.js
│
├── test/
│   └── invoice-gst.test.js
│
├── config.js
├── package.json
├── package-lock.json
├── server.js
└── README.md

⚙️ Installation and Setup

1. Clone the repository

git clone https://github.com/elika-devika/ShopLedger.git

2. Navigate to the project folder

cd ShopLedger

3. Install dependencies

npm install

4. Start the application

Run the start script configured in "package.json".

npm start

If no start script is configured, check the project instructions in "package.json" before starting the server.

🧪 Testing

Run the tests using the test script configured in "package.json".

npm test

🎯 Project Objective

The main objective of ShopLedger is to simplify shop management by bringing product handling, customer records, inventory tracking, orders, invoices, and reporting into a single application.

👩‍💻 Author

Devika

🔗 GitHub Repository

"ShopLedger – GitHub" (https://github.com/elika-devika/ShopLedger)

---

⭐ If you find this project useful, consider giving the repository a star!

Thank you for visiting ShopLedger!
