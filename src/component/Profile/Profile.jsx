import React, { use } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import { toast } from "react-toastify";
import Loading from "../Loading/Loading";

const Profile = () => {
  const { updateUser, setUser, user } = use(AuthContext);

   if (!user) {
      return <Loading></Loading>;
    }

  const handleUpdateUser = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Your information has been updated.");
        e.target.reset();
      })
      .catch((err) => {
        toast.error(err.message);
        setUser(user)
      });
  };

  return (
    <div className="pb-10">
      <title>profile</title>
      <div className="w-[90%] md:max-w-4xl mx-auto mt-16 mb-20 p-6 bg-white rounded-3xl shadow-lg">
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          My Profile
        </h2>

        {/* User Info Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
          {/* Photo */}
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-400 shadow-md">
            <img
              src={user.photoURL}
              alt="User Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* User Details */}
          <div className="flex-1 space-y-2">
            <p className="text-gray-700 text-sm md:text-lg">
              <span className="font-semibold">Name:</span> {user.displayName}
            </p>
            <p className="text-gray-700 text-sm md:text-lg">
              <span className="font-semibold">Email:</span> {user.email}
            </p>
            <p className="text-gray-700 text-sm md:text-lg">
              <span className="font-semibold">Photo URL:</span> {user.photoURL}
            </p>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleUpdateUser} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              name="name"
              required
              placeholder="Update Name"
              className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              type="text"
              name="photo"
              required
              placeholder="Update Photo URL"
              className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
          <button
            type="submit"
            className="w-full md:w-1/3 bg-orange-500 text-white font-semibold py-2 rounded-xl hover:bg-black transition-all duration-300"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
