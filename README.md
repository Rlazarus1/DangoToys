# DangoToys

A toy rental web app I built for a college PBL project. You can browse a toy catalog, search and filter by category, keep a wishlist, add toys to a cart and check out. There's also an admin panel for adding and removing toys from the catalog.

## Tech

- **Frontend:** HTML, Tailwind CSS (CDN), vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose

## Project structure

```
index.html          catalog page
pages/              homepage, login, signup, wishlist, checkout, customer dashboard, admin pages
script.js           frontend logic (catalog, filters, wishlist, cart, admin toy management)
assets/images/      images used by the site
toy-backend/        Express API
  server.js
  models/           User, Toy, Purchase
  controllers/
  routes/
```

## API

| Method | Route | What it does |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/toys` | List all toys |
| POST | `/api/toys` | Add a toy |
| DELETE | `/api/toys/:id` | Delete a toy |
| GET / POST / DELETE | `/api/wishlist` | Wishlist (kept in server memory) |
| POST | `/api/purchases/create` | Save a purchase |
| GET | `/api/purchases/user/:userId` | A user's purchase history |

## Running it locally

You'll need Node.js and a MongoDB database (local or Atlas).

```bash
cd toy-backend
npm install
cp .env.example .env   # then put your own MongoDB connection string in MONGO_URI
node server.js         # runs on http://localhost:5000
```

Then open `index.html` in your browser (or serve the folder with any static server, e.g. VS Code Live Server).

## Demo-only credentials

The admin login in `script.js` (`admin` / `admin123`) is a hardcoded check in the browser, there only so the admin panel can be demoed locally. It isn't a real credential and shouldn't be used in production. A real deployment would check admin logins on the server and store passwords hashed (for example with bcrypt).

## Known limitations

This was a learning project, so a few things aren't production-ready:

- Passwords are stored in plain text (no hashing yet).
- The admin login is a hardcoded demo check in the frontend.
- The wishlist API keeps data in memory, so it resets when the server restarts.

## License

MIT, see [LICENSE](LICENSE).
