// src/App.jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// 🏠 Import the pages we created
import AllProvince from './pages/AllProvince.jsx';
import HeritageDetails from './pages/HeritageDetails.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import Signup from './pages/Signup.jsx';
import './styles/index.css';

// A simple 404 Not Found component
const NotFound = () => (
  <div className="flex items-center justify-center h-screen bg-neutral-soft">
    <h1 className="text-4xl text-feature-red font-serif">404 | Page Not Found</h1>
  </div>
);


const App = () => {
  return (
    // The routing logic is correct and remains the same
    <BrowserRouter>
      <Routes>
        
        {/* Home Page is the default route */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Other planned routes */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/all-province" element={<AllProvince />} />
        <Route path="/heritage/:id" element={<HeritageDetails />} />
        
        <Route path="*" element={<NotFound />} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;