import React, { useEffect, useState } from "react";
import { GetUserProfile } from "../Api";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await GetUserProfile();
      setUser(data);
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      {user && (
        <div className="bg-gray-900 p-8 rounded-xl">
          <h2 className="text-2xl mb-4">Profile</h2>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
};

export default Profile;