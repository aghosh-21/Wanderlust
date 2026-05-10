🧠 Core Logic
1. Application Setup
index.js initializes the Express server, connects to MongoDB, mounts middleware, and defines routes. Static assets are served from the public/ directory.

2. Database Seeding
The init/ module populates the database with sample listings from data.js using the Mongoose model defined in models/listing.js. Run it before starting the app for the first time.

3. Data Integrity
Client‑side validation in public/js/formvalided.js improves user experience.

Server‑side validation uses Joi schemas (defined in schema.js) to ensure that all incoming request data matches the expected structure before saving to the database.

4. Error Management
Asynchronous route handlers are wrapped with warpasync.js, which catches any errors and forwards them to the custom ExpressError class. The error is then rendered using error.ejs.

5. Dynamic UI Rendering
All UI templates are written in EJS.

boilerplate.ejs provides the master layout and includes the navbar and footer partials.

Specific views under views/listing/ render listing data dynamically, enabling full CRUD functionality.

🗂️ Project Structure

WanderLust/
├── index.js                     # Express app entry point
├── init/
│   ├── data.js                  # Seed data for listings
│   └── index.js                 # Database initialization script
├── models/
│   └── listing.js               # Mongoose schema & model
├── public/
│   ├── css/
│   │   └── style.css            # Primary stylesheet
│   └── js/
│       └── formvalided.js       # Client-side validation
├── utils/
│   ├── ExpressError.js          # Custom error class
│   └── warpasync.js             # Async error wrapper
├── views/
│   ├── layouts/
│   │   └── boilerplate.ejs      # Master layout
│   ├── includes/
│   │   ├── navbar.ejs
│   │   └── footer.ejs
│   ├── listing/
│   │   ├── index.ejs            # List all listings
│   │   ├── show.ejs             # View single listing
│   │   ├── new.ejs              # Create listing form
│   │   └── edit.ejs             # Edit listing form
│   ├── error.ejs                # Error page
│   └── schema.js                # Joi validation schemas
├── package.json
└── package-lock.json
