import { useState } from "react";

function Login() {
  // Multi-input state
  const [formData, setFormData] = useState({ username: '', password: '' });

  // Handle input changes for both fields
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginTop: 40 }}>
      <h2>Login</h2>
      <div>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          style={{ margin: 8 }}
        />
      </div>
      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={{ margin: 8 }}
        />
      </div>
      <button type="submit">Login</button>
      <p>Current username: {formData.username}</p>
    </form>
  );
}

export default Login;
