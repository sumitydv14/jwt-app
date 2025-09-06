import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './routes/ProtectedRoute';
  import { Bounce, ToastContainer } from 'react-toastify';

function App() {
  return (
    <BrowserRouter>
       <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path="/dashboard" element={
               <ProtectedRoute>
                  <Dashboard />
               </ProtectedRoute>
            }/>
       </Routes>
       <ToastContainer
position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </BrowserRouter>
  );
}

export default App;
