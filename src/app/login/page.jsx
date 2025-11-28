// "use client";
// import React from "react";

// const page = () => {
//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//       <div className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-md">
//         <h1 className="text-3xl font-bold text-black text-center mb-6">Login</h1>

//         <form 
//         //onSubmit={handleEmailLogin} 
//         className="space-y-5">
//           <div>
//             <label className="block text-gray-700 mb-1 font-semibold">
//               Email
//             </label>
//             <input
//               type="email"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="Enter your email"
//              // value={email}
//               //onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1 font-semibold">
//               Password
//             </label>
//             <input
//               type="password"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="Enter your password"
//              // value={password}
//              // onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </form>

//         <div className="mt-6">
//           <button
//             //onClick={handleGoogleLogin}
//             className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center space-x-2"
//           >
//             <span>Sign in with Google</span>
//           </button>
//         </div>

//         <p className="text-center text-gray-600 mt-4">
//           Don’t have an account?{" "}
//           <a className="text-blue-600 hover:underline" href="/register">
//             Register
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };


// export default page;



"use client";
import React, { useContext, useState } from "react";
 // path ঠিকমতো বসাও
import { useRouter } from "next/navigation";
import { AuthContext } from "@/Context/AuthContext";

const Page = () => {
  const { signInUser, signInWithGoogle, loading } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  // Email Login Handler
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signInUser(email, password);
      router.push("/"); // login successful
    } catch (err) {
      setError(err.message);
    }
  };

  // Google Login Handler
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      router.push("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-black text-center mb-6">Login</h1>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="text-red-600 text-center mb-4 font-semibold">{error}</p>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <div className="mt-6">
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center space-x-2"
          >
            <span>Sign in with Google</span>
          </button>
        </div>

        <p className="text-center text-gray-600 mt-4">
          Don’t have an account?{" "}
          <a className="text-blue-600 hover:underline" href="/register">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Page;
