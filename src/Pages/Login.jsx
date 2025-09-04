import { yupResolver } from "@hookform/resolvers/yup";
import React, { useContext } from "react";
import loginSchema from "../validation/loginSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import AuthContext from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        data
      );
      console.log(res.data);
      const token = res.data.token;
      const username = res.data?.user?.name;
      if (token && username) {
        login(token, username);
      }

      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container my-5 d-flex flex-column align-items-center">
      <h1 className="text-2xl font-bold text-warning fst-italic mt-5 text-center">
        Welcome To Login Page
      </h1>
      <form className="w-50 mx-auto mt-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-bold">
            Email Address
          </label>
          <input type="email" className="form-control" {...register("email")} />
          {errors.email && (
            <p className="text-danger">{errors.email.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-bold">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-danger">{errors.password.message}</p>
          )}
        </div>

        <div className="d-flex justify-content-center align-items-center flex-column gap-3">
          <button
            type="submit"
            className="btn btn-warning d-block fw-bold text-white mt-4 w-100"
          >
            Login
          </button>
          <p className=" d-block fw-bold mt-2">
            Don't have an account?
            <Link className="ms-1" to="/sign-up">
              Sign up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
