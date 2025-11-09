# Employee Dashboard (React)

Simple React app that implements:
- Navbar with Home and Employee Form links
- Home / Dashboard page that fetches and displays users from:
  https://jsonplaceholder.typicode.com/users (showing id, name, email)
- Employee Form with fields: Name, Designation, Location, Salary
- Routing between pages (React Router v6)
- Uses Bootstrap for styling (CDN)

How to run
1. Install dependencies
   npm install

2. Start dev server
   npm start

Notes
- The Employee Form in this demo does not send data to a backend. It shows submitted values below the form for demo purposes.
- Data for the dashboard is fetched from the external API URL provided.