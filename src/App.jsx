import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import ProtectedRoute from './auth/ProtectedRoute';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route 
          path='/login' 
          element={<Login/>} 
        />

        <Route 
          path='/dashboard' 
          element={
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>} 
        />
      </Routes>
    </>
  );
}

export default App;