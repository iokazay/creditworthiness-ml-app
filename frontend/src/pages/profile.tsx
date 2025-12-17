import React from "react";
import { useEffect, useState } from "react";
import { getProfile } from "../api";

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getProfile(token)
        .then((res) => setProfile(res.data))
        .catch(() => alert("❌ Unauthorized or invalid token"));
    } else {
      alert("Please login first");
    }
  }, []);

  if (!profile)
    return <div className="text-center mt-20 text-gray-500">Loading...</div>;

  return (
    <div className="flex justify-center mt-16">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">👤 Profile</h2>
        <p><b>Username:</b> {profile.username}</p>
        <p><b>Email:</b> {profile.email}</p>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
