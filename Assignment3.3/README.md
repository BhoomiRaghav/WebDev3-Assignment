# Web Dev III – Assignment 3

This is a simple inventory-management backend I made for Unit 3. It uses Node.js, Express, MongoDB, and Mongoose. You can use it to add products, update them, keep track of stock, and get a couple of useful inventory reports.

## What it can do

- Add, view, edit, and delete products
- Make sure product fields are valid and SKUs are not repeated
- Filter products by category or search by name
- Sort products and split results into pages
- View one product using its MongoDB ID
- See products that are running low on stock
- Get a category-wise stock summary
- Add or remove stock without letting quantity go below zero
- Use one central error handler so errors stay readable

## What you need

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string
- Postman, if you want to test the routes easily

## Getting it running

1. Open the project folder in VS Code or your terminal.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` and rename the copy to `.env`.
4. Add your MongoDB connection string. If you are using MongoDB locally, your `.env` can look like this:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/inventory_management
   NODE_ENV=development
   ```

5. Start the server:

   ```bash
   npm run dev
   ```

   Or use:

   ```bash
   npm start
   ```

6. The server should be available at `http://localhost:5000`.

## API routes

Base URL: `http://localhost:5000/api/products`

| Method | Route | What it does |
| --- | --- | --- |
| POST | `/` | Add a product |
| GET | `/` | Get products, with filters, sorting, and pagination |
| GET | `/:id` | Get one product |
| PUT | `/:id` | Update a product |
| DELETE | `/:id` | Delete a product |
| GET | `/low-stock` | Show products at or below their reorder level |
| GET | `/summary` | Get a summary grouped by category |
| PATCH | `/:id/stock` | Add or remove stock |

## Adding a product

Send a `POST` request to `/api/products` with JSON like this:

```json
{
  "name": "Gaming Mouse",
  "sku": "GM-101",
  "category": "Electronics",
  "price": 1500,
  "quantity": 25,
  "reorderLevel": 5,
  "supplier": "Logitech"
}
```

## Listing products

Here are a few examples:

```text
GET /api/products
GET /api/products?category=Electronics
GET /api/products?search=mouse
GET /api/products?sort=price&order=asc
GET /api/products?page=1&limit=5
GET /api/products?category=Electronics&sort=price&order=desc&page=1&limit=5
```

You can sort by `name`, `price`, `quantity`, `category`, or `createdAt`. Use `asc` or `desc` for the order.

## Getting or updating one product

Use the product's `_id` in the URL:

```text
GET /api/products/PRODUCT_ID
PUT /api/products/PRODUCT_ID
```

Example update body:

```json
{
  "price": 1600,
  "quantity": 30
}
```

## Changing stock

Use `PATCH /api/products/PRODUCT_ID/stock`.

```json
{ "change": 10 }
```

Positive numbers add stock. Negative numbers mean items were sold:

```json
{ "change": -3 }
```

If the change would make the quantity negative, the API will reject it.

## Reports

- `GET /api/products/low-stock` shows products where `quantity` is less than or equal to `reorderLevel`.
- `GET /api/products/summary` groups products by category and shows the item count, total quantity, stock value, and average price.

## Quick Postman test plan

1. Add at least three products in different categories.
2. Get all products and copy an `_id`.
3. Get that one product by ID.
4. Update a field using `PUT`.
5. Try a positive and negative stock adjustment.
6. Test searching, filtering, sorting, and pagination.
7. Add a low-quantity product and check `/low-stock`.
8. Check `/summary`.
9. Delete a test product when you are done.

## Project files

```text
config/db.js
controllers/productController.js
middleware/errorHandler.js
models/Product.js
routes/productRoutes.js
.env.example
.gitignore
server.js
package.json
```
