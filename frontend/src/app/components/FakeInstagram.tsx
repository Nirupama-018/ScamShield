import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FakeInstagram() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const update = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    localStorage.setItem("phishedData", JSON.stringify(form));
    navigate("/awareness-lab");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[350px] bg-black border border-gray-700 p-8 rounded-lg text-white text-center">

        <h1 className="text-3xl font-semibold mb-6">Instagram</h1>

        <input
          type="text"
          name="username"
          placeholder="Phone number, username, or email"
          onChange={update}
          className="w-full p-3 mb-3 bg-gray-900 border border-gray-600 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={update}
          className="w-full p-3 mb-4 bg-gray-900 border border-gray-600 rounded"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 p-2 rounded font-semibold"
        >
          Log in
        </button>

        <p className="text-xs text-gray-400 mt-4">
          ⚠ Educational Simulation Only
        </p>
      </div>
    </div>
  );
}
