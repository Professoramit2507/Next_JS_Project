import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-2xl rounded-xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-black text-center mb-6">Create Account</h1>

        <form 
        //onSubmit={handleRegister} 
        className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter your name"
            //   value={name}
            //   onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter your email"
            //   value={email}
            //   onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Create a password"
            //   value={password}
            //   onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Register
          </button>
            <div className="mt-6">
          <button
            //onClick={handleGoogleLogin}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center space-x-2"
          >
            <span>Register in with Google</span>
          </button>
        </div>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <a className="text-blue-600 hover:underline" href="/login">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default page;
