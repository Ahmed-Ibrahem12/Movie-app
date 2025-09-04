import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddGame = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErr = {};

    if (!form.name.trim()) newErr.name = "This field is required";
    if (form.description.length > 200) newErr.description = "Max length is 200";
    if (!form.price || Number(form.price) <= 0)
      newErr.price = "Price should be greater than 0";

    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      navigate("/");
    }
  };

  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Add New Movie</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Movie Name</label>
          <input
            type="text"
            name="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="text-danger mt-1">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            rows="4"
            className={`form-control ${errors.description ? "is-invalid" : ""}`}
            value={form.description}
            onChange={handleChange}
          ></textarea>
          {errors.description && (
            <div className="text-danger mt-1">{errors.description}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            value={form.price}
            onChange={handleChange}
          />
          {errors.price && (
            <div className="text-danger mt-1">{errors.price}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddGame;
