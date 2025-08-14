
# Admin Dashboard Example with React and Django

This project provides a simple admin dashboard built with React on the frontend and Django on the backend. It demonstrates how to create charts and tables similar to the layout in the provided screenshot, and fetch data from a Django API.

## Backend (Django)

### Setup

1. Ensure Python and pip are installed on your system.
2. Navigate to the `backend` directory and install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run migrations (if needed) and start the server:
   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

The API will be available at `http://localhost:8000/api/`.

### API Endpoints
- `/api/sessions_by_channel/` – Returns sessions data for the doughnut chart.
- `/api/events/` – Returns events data for the line chart.
- `/api/device_stats/` – Returns device statistics.
- `/api/sessions_by_employee/` – Returns employee session counts for the table.
- `/api/sales_analytics/` – Returns sales analytics data for the line chart and card.

The API responses are hard-coded for demonstration purposes.

## Frontend (React)

### Setup

1. Ensure Node.js and npm are installed on your system.
2. Navigate to the `frontend` directory and install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000/`.

### Features

- Sidebar with navigation links.
- Topbar with navigation and user area.
- Dashboard page with charts and tables.
- Data fetched from the Django backend API using Axios.

## Notes

- The data in the API is static and can be modified in `backend/dashboard/views.py`.
- Adjust the URLs in the React app if running the backend on a different host or port.
