import React, { use, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { toast } from "react-toastify";

const Login = () => {
  const { signIn, googleSignIn, setUser } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef();

  // email and password login
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signIn(email, password)
      .then(() => {
        toast.success('Logged in successfully with Email and Password — Welcome,')
        e.target.reset();
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  // google login
  const handleGoogleLogin = () => {
    googleSignIn()
      .then((res) => {
        toast.success("Logged in successfully with Google — Welcome,");
        setUser(res.user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };
  

  return (
    <>
      <title>login</title>
      <div className="pb-20">
        <div className="w-[80%] md:w-[30%] bg-white rounded-3xl shadow-md p-6 mt-16 mx-auto">
          <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
            Login Your Account
          </h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <fieldset className="fieldset">
              {/* email  */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                ref={emailRef}
                required
                className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />

              {/* password  */}
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Your Password"
                required
                className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <div className="-ml-2.5">
                <a
                  onClick={() =>
                    navigate("/forget-password", {
                      state: { email: emailRef.current.value },
                    })
                  }
                  className="link link-hover text-gray-500"
                >
                  Forgot password?
                </a>
              </div>
            </fieldset>

            {/* button group  */}
            <button
              type="submit"
              className="w-full bg-orange-500 text-white font-semibold py-2 rounded-xl hover:bg-black transition-all duration-300"
            >
              Login
            </button>

            <button
              onClick={handleGoogleLogin}
              type="submit"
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
              Don't have an account?
              <Link to="/register" className="text-blue-500 underline">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
