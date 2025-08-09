
import React from 'react';

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-green-100 flex items-center justify-center">
      {/* Card Container */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-4xl flex overflow-hidden">
        {/* Left Panel */}
        <div className="bg-green-800 text-white w-2/5 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">Welcome to Excel Analytic Program</h2>
          <p>
            Upload your Excel File
            <br />
            to get 2D and 3D charts
          </p>
        </div>

        {/* Right Panel (Form) */}
        <div className="w-3/5 p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password</h2>
          <p className="text-gray-600 mb-6">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-gray-700 font-medium">Email Address</span>
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </label>

            <button
              type="submit"
              className="bg-green-800 hover:bg-green-900 text-white font-semibold py-2 rounded-md transition duration-300"
            >
              Send Reset Link
            </button>
          </form>

          {/* Separator */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-4 text-gray-500">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Bottom Links */}
          <div className="flex justify-between text-sm">
            <a
              href="/login"
              className="text-green-800 hover:underline hover:text-green-900"
            >
              Back to Login
            </a>
            <a
              href="/register"
              className="text-green-800 hover:underline hover:text-green-900"
            >
              Create an account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
