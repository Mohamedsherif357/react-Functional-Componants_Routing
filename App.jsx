import React, { useState } from "react";
import TextInput from "./TextInput";
import "./App.css";

const App = () => {
  const [text, setText] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  
  function handlebtn(){
    setDarkMode(!darkMode)
  }

  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Watch" },
    { id: 4, name: "Tablet" }
  ];

  const [filter, setFilter] = useState("");
  const [gridView, setGridView] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const isValidEmail = /\S+@\S+\.\S+/.test(form.email);
  const isFormValid = form.name && form.email && form.password && isValidEmail;

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) setSubmittedData(form);
  };

  const handleClear = () => {
    setForm({ name: "", email: "", password: "" });
    setSubmittedData(null);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>text: {text}</p>

      <button onClick={handlebtn}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>

      <hr />

      <h2>Products</h2>
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setFilter(e.target.value)}
      />
      <button onClick={() => setGridView(!gridView)}>
        Switch to {gridView ? "List" : "Grid"} View
      </button>

      <div className={gridView ? "grid" : "list"}>
        {products
          .filter((item) => item.name.toLowerCase().includes(filter.toLowerCase()))
          .map((item) => (
            <div key={item.id} className="product-item">
              {item.name}
            </div>
          ))}
      </div>

      <hr />

      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <TextInput
          label="Name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Enter your name"
        />

        <TextInput
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="Enter your email"
        />
        {!isValidEmail && form.email && <p style={{ color: "red" }}>Invalid email format</p>}

        <TextInput
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
          placeholder="Enter your password"
        />

        <button type="submit" disabled={!isFormValid}>Submit</button>
        <button type="button" onClick={handleClear}>Clear</button>
      </form>

      {submittedData && (
        <div className="preview">
          <h3>Form Submitted Data:</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Password:</strong> {submittedData.password}</p>
        </div>
      )}
    </div>
  );
};

export default App;
