import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Login successful!');
        localStorage.setItem('token', data.token); // ✅ Save token to localStorage

        setTimeout(() => {
          navigate('/dashboard'); // ✅ Redirect after toast
        }, 1500);
      } else {
        toast.error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Something went wrong');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-100 pt-10">
      <div className="bg-gray-100 flex rounded-xl shadow-lg max-w-3xl p-5">
        {/* Left Section */}
        <div className="w-1/3 bg-green-800 text-white p-6 flex flex-col justify-center rounded-l-xl">
          <h2 className="text-lg font-semibold mb-2">Welcome to Excel Analytic Program</h2>
          <p>Upload your Excel File to get 2D and 3D charts</p>
        </div>

        {/* Right Section */}
        <div className="w-2/3 p-8">
          <h2 className="text-2xl font-bold mb-2">Login</h2>
          <p className="mb-6 text-sm text-gray-600">If you already a member, easily login</p>

          <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-800"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-800"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-800 text-white p-2 rounded-xl hover:bg-green-900"
            >
              Login
            </button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-gray-300" />
            <span className="mx-2 text-sm text-gray-500">or</span>
            <div className="flex-grow border-t border-gray-300" />
          </div>

          <p
            onClick={() => navigate('/forgetpassword')}
            className="text-sm text-green-800 font-semibold hover:underline cursor-pointer"
          >
            Forget Password
          </p>

          <p className="text-sm">
            Don’t have an account?{' '}
            <span
              onClick={() => navigate('/register')}
              className="text-green-800 font-semibold hover:underline cursor-pointer"
            >
              Register
            </span>
          </p>
        </div>
      </div>
      <ToastContainer position="top-center" />
    </div>
  );
}

export default Login;

