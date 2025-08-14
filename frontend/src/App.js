import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import UIElements from './pages/UIElements';
import FormElements from './pages/FormElements';
import ChartsPage from './pages/ChartsPage';
import TablesPage from './pages/TablesPage';
import IconsPage from './pages/IconsPage';
import UserPages from './pages/UserPages';
import ErrorPages from './pages/ErrorPages';
import DocsPage from './pages/DocsPage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Sidebar />
          <div className="main-container">
            <Topbar />
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/ui-elements"
                element={
                  <PrivateRoute>
                    <UIElements />
                  </PrivateRoute>
                }
              />
              <Route
                path="/form-elements"
                element={
                  <PrivateRoute>
                    <FormElements />
                  </PrivateRoute>
                }
              />
              <Route
                path="/charts"
                element={
                  <PrivateRoute>
                    <ChartsPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/tables"
                element={
                  <PrivateRoute>
                    <TablesPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/icons"
                element={
                  <PrivateRoute>
                    <IconsPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/user-pages"
                element={
                  <PrivateRoute>
                    <UserPages />
                  </PrivateRoute>
                }
              />
              <Route
                path="/error-pages"
                element={
                  <PrivateRoute>
                    <ErrorPages />
                  </PrivateRoute>
                }
              />
              <Route
                path="/docs"
                element={
                  <PrivateRoute>
                    <DocsPage />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
