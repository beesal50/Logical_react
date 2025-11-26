import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(username, password);
    setUsername("");
    setPassword("");
  };

  return (
    <div className="flex gap-3 w-screen h-screen justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 justify-center items-center border-2 rounded-2xl border-amber-50 px-16 py-12"
      >
        <div className="text-xl">
          <label>Username : </label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border-2 p-2 outline-none rounded-xl border-amber-50 "
            type="text"
          />
        </div>
        <div className="text-xl">
          <label>Password : </label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 p-2 outline-none rounded-xl border-amber-50 "
            type="password"
          />
        </div>
        <button
          className="border-2 px-5 py-2 hover:cursor-pointer rounded"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
