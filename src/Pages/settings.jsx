import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';

const Settings = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated settings:', formData);
    alert("Settings updated (dummy alert)");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center py-12">
      <div className="bg-white shadow-2xl rounded-3xl px-10 py-8 w-full max-w-4xl">
        <h2 className="text-3xl font-bold text-green-900 text-center mb-10">⚙️ User Settings</h2>

        <div className="space-y-10">
          {/* Profile Info Card */}
          <div className="border rounded-2xl p-6 shadow-md bg-green-50/50">
            <div className="flex items-center gap-3 mb-5">
              <FaUser className="text-green-800 text-xl" />
              <h3 className="text-xl font-semibold text-green-800">Profile Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
            </div>
          </div>

          {/* Change Password Card */}
          <form onSubmit={handleSubmit} className="border rounded-2xl p-6 shadow-md bg-green-50/50">
            <div className="flex items-center gap-3 mb-5">
              <FaLock className="text-green-800 text-xl" />
              <h3 className="text-xl font-semibold text-green-800">Change Password</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Enter current password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
            </div>

            <div className="mt-6 text-center">
              <button
                type="submit"
                className="bg-green-800 text-white px-6 py-2 rounded-xl hover:bg-green-900 transition duration-300"
              >
                Update Settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;


