import React from "react";

const login = ({setCurrentPage}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  //Handle Login Form Submit
  const handleLogin = async (e) => {
    e.preventDefault();
  };

  return <div className="w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center">
    <h3 className="text-lg font-semibold text-black">Welcome Back!</h3>
    <p className="text-xs text-slate-700 mt-[5px] mb-6">
      Please neter your details to log in
    </p>

    <form onSubmit={handleLogin}>
      <input
        value={email}
        onChange={({ target }) => setEmail(target.value)}
        label="Email Address"
        placeholder="your@email.com"
        type="text"
      />

      <input 
        value={password}
        onChange={({ target }) => setPassword(target.value)}
        label="Password"
        placeholder="Enter your password"
        type="password"
      />
    </form>
  </div>;
}

export default login;