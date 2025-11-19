import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const ForgetPassword = () => {
  const { passwordReset } = use(AuthContext);
  const location = useLocation();
  const [email, setEmail] = useState("");
  const  navigate = useNavigate();

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleReset = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email!");
      return;
    }
    passwordReset(email)
      .then(() => {
        toast.success("Password reset link sent! Redirecting to Gmail...");
        window.open("https://mail.google.com/", "_blank");
        e.target.reset();
        navigate('/')
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <>
    <title>Reset Password</title>
    <div className="pb-20">
      <div className="w-[80%] md:w-[30%] mx-auto mt-20 p-6 bg-white rounded-3xl shadow-md">
        <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
          Reset Password
        </h2>
        <form onSubmit={handleReset}>
          <label className="label">Email</label>
          <input
            type="email"
            value={email}
            placeholder="Your Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-semibold py-2 mt-3 rounded-xl hover:bg-black transition-all duration-300"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
    </>
  );
};

export default ForgetPassword;
