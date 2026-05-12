// // import React, { useEffect } from 'react';
// // import { Routes, Route, Navigate } from 'react-router-dom';
// // import Navbar from './components/Navbar';
// // import Home from './pages/Home';
// // import About from './pages/About';
// // import Service from './pages/Service';
// // import Products from './pages/Products';
// // import Jobs from './pages/admin/Jobs';
// // import Careers from './pages/Careers';  
// // import Contact from './pages/Contact';
// // import AdminLayout from './pages/admin/AdminLayout';
// // import AdminLogin from './pages/admin/AdminLogin';
// // import Dashboard from './pages/admin/Dashboard';
// // import api from './services/api';
// // import './pages/admin/Dashboard.css';
// // import './App.css';
// // import AdminProducts from './pages/admin/AdminProducts';
// // import AdminSettings from './pages/admin/AdminSettings';

// // // Protected Route wrapper - Check for adminToken instead
// // const ProtectedRoute = ({ children }) => {
// //   const isLoggedIn = localStorage.getItem('adminToken') !== null;
// //   return isLoggedIn ? children : <Navigate to="/admin/login" />;
// // };

// // function App() {
// //   // Test backend connection
// //   useEffect(() => {
// //     const testBackend = async () => {
// //       const result = await api.testConnection();
// //       if (result) {
// //         console.log('✅ Backend connected:', result);
// //       } else {
// //         console.log('❌ Backend not connected');
// //       }
// //     };
// //     testBackend();
// //   }, []);

// //   return (
// //     <div className="App">
// //       {/* Navbar will show on all routes except admin routes */}
// //       <Routes>
// //         <Route path="/admin/*" element={null} />
// //         <Route path="/admin/login" element={null} />
// //         <Route path="/admin/dashboard" element={null} />
// //         <Route path="*" element={<Navbar />} />
// //       </Routes>
      
// //       <main>
// //         <Routes>
// //           {/* Main Site Routes */}
// //           <Route path="/" element={<Home />} />
// //           <Route path="/home" element={<Home />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/service" element={<Service />} />
// //           <Route path="/products" element={<Products />} />
// //           <Route path="/careers" element={<Careers />} />
// //           <Route path="/contact" element={<Contact />} />
          
// //           {/* Admin Routes - No Navbar */}
// //           <Route path="/admin/login" element={<AdminLogin />} />
// //           <Route path="/admin" element={
// //             <ProtectedRoute>
// //               <AdminLayout />
// //             </ProtectedRoute>
// //           }>
// //             <Route index element={<Navigate to="/admin/dashboard" />} />
// //             <Route path="dashboard" element={<Dashboard />} />
// //             <Route path="products" element={<AdminProducts />} />
// //             <Route path="jobs" element={<Jobs />} />
// //             <Route path="settings" element={<AdminSettings />} />
// //           </Route>
// //         </Routes>
// //       </main>
// //     </div>
// //   );
// // }

// // export default App;


import { Routes, Route } from 'react-router-dom';   // ← no Router import
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './newpages/NewHome';
// import About from './newpages/About';
// import Service from './newpages/Service';
// import Contact from './newpages/Contact';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<About />} />
          <Route path="/services" element={<Service />} />
          <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;