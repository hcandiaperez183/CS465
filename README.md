# CS465
Students will design and develop a full stack application through the utilization of programming language frameworks. In creating a full stack application, students will also be responsible for developing a database as well as the code that interfaces their application to the database. This course is the first course in a two-course sequence.

# Travlr Getaways – Full Stack Web Application
**CS 465: Full Stack Development I – Southern New Hampshire University**

Travlr Getaways is a full stack MEAN application. It has a customer-facing website built with Express and Handlebars, and an Angular single-page application (SPA) for administrators. Both share a REST API backed by MongoDB, and admin actions are secured with JWT authentication.

## Architecture

This project used several kinds of frontend development. The customer site started as static HTML pages served by Express. That worked, but every trip was hard-coded into the markup. I then converted the pages to Handlebars templates, so the server could render trip data dynamically using shared layouts and partials. JavaScript ran on the server through Node and Express, handling routing and the controllers that fetch data and pass it to the views. With this approach, every click loads a new page from the server. The admin side is an Angular SPA instead: it loads once in the browser, then updates only the parts of the page that change, calling the API in the background. That makes it faster and more interactive, but it adds complexity on the client, such as components, services, and client-side routing. Server-rendered pages are a good fit for a public site that mostly displays content. The SPA is a better fit for an admin tool where users edit data often.

The backend used MongoDB, a NoSQL database, because it stores data as flexible JSON-like documents. A trip fits naturally into one document, and the data keeps the same shape from the database through Express to Angular, so nothing has to be translated between tables and objects. MongoDB also makes it easy to add fields as requirements change. Mongoose added schemas and validation on top.

## Functionality

JavaScript is a programming language with logic and functions. JSON is only a text format for data: it can't contain functions, and its syntax is stricter. JSON connects the whole stack. MongoDB stores documents in a JSON-like format, the Express API sends and receives JSON, and the Angular services consume that JSON and bind it to components. As long as both sides agree on the shape of the data, the frontend and backend can be developed independently.

I refactored the code several times during the project. I replaced hard-coded HTML with Handlebars templates. I moved the trip data from a static JSON file into MongoDB. I changed the customer site's travel controller to pull trips from the API, so both sides of the app share one source of data. In Angular, I moved all HTTP calls into the shared TripData and Authentication services and added a JWT interceptor, so the token is attached automatically instead of in every request. I also built a reusable trip-card component that displays every trip in the listing. Reusable UI components cut down on duplicated code, keep the interface consistent, and make maintenance easier, because a change in one place updates everywhere the component is used.

## Testing

An endpoint is a URL the API exposes, such as /api/trips or /api/trips/:tripCode. The HTTP method defines the action at that endpoint: GET retrieves data, POST creates it, PUT updates it, and DELETE removes it. I tested each endpoint with Postman, checking that it returned the correct data and status codes and handled bad input without crashing. Security made testing harder. Passwords are salted and hashed with PBKDF2, and logging in returns a JWT that expires after one hour. The POST, PUT, and DELETE routes are protected by middleware that returns a 401 error when a request has no valid token, while the GET routes stay public for the customer site. To test the protected routes, I had to log in first and send the token in the Authorization header. I also confirmed that requests with missing or invalid tokens were rejected.

## Reflection

This course gave me hands-on experience building a complete application from the database to the user interface. That is exactly the kind of work full stack developer roles require. I learned to build server-side apps with Node and Express, design and consume REST APIs, model data in MongoDB with Mongoose, build an Angular SPA, and secure an application with hashed passwords and JWTs. I also got better at debugging across the whole stack and at using Git and GitHub for version control. Having a working, secured full stack project in my portfolio gives me something concrete to show employers. The course also gave me confidence that I can learn new frameworks and connect them into a working system.
