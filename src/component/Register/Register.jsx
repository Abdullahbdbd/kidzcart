import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { IoIosEyeOff } from "react-icons/io";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const Register = () => {
  const { createUser, setUser, updateUser, googleSignIn } = use(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword]=useState(false);

  // toggle password 
  const handleTogglePassword=()=>{
    setShowPassword(!showPassword)
  }
  
  // email and password signIn
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const upperCase = /(?=.*[A-Z])/;
    const lowerCase = /(?=.*[a-z])/;

    if (password.length < 6) {
      return toast.error("Password should be 6 character");
    } 
    else if (!upperCase.test(password)) {
      return toast.error("Please enter at least one uppercase");
    } 
    else if (!lowerCase.test(password)) {
      return toast.error("Please enter at least one lowerCase");
    }
    return createUser(email, password)
      .then((res) => {
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...res.user, displayName: name, photoURL: photo });
            toast.success('Account created successfully — Welcome')
            navigate("/");
          })
          .catch((err) => {
            toast.error(err.message);
            setUser(res.user);
          });
        e.target.reset();
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  // google signIn
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((res) => {
        toast.success("Account created successfully — Welcome");
        setUser(res.user);
        navigate("/");
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <>
    <title>Register</title>
    <div className="pb-20">
      <div className="w-[80%] md:w-[30%] bg-white rounded-3xl shadow-md p-6 mt-16 mx-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
          Register Your Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <fieldset className="fieldset">
            {/* name  */}
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            {/* photo url  */}
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              placeholder="Photo Url"
              required
              className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            {/* email  */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            {/* password  */}
            <label className="label">Password</label>
            <div className="relative">
              <span onClick={handleTogglePassword} className="absolute right-4 top-2.5">
                {showPassword?<FaRegEyeSlash size={15} />:<FaRegEye size={15} />}</span>
            <input
              type={
                showPassword? 'text':'password'
              }
              name="password"
              placeholder="Your Password"
              required
              className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-semibold py-2 rounded-xl hover:bg-black transition-all duration-300"
          >
            Register
          </button>

          <button
            type="submit"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 font-semibold py-2 rounded-xl shadow-sm hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <img
              className="w-5"
              src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000"
              alt=""
            />
            Login with Google
          </button>

          <p className="text-sm">
            Allready Have An Account?
            <Link to="/login" className="text-blue-500 underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
    </>
  );
};

export default Register;
