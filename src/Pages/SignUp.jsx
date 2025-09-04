import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import signupSchema from "../validation/signupSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        data
      );
      console.log(res.data);
      toast.success("User registered successfully");
      reset();
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-warning fst-italic mt-5 text-center">
        Sign Up Page
      </h1>
      <form className="w-50 mx-auto mt-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-bold">
            Name
          </label>
          <input type="text" className="form-control " {...register("name")} />
          {errors.name && <p className="text-danger">{errors.name.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-bold">
            Email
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
        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-bold">
            Confirm Password
          </label>
          <input
            type="password"
            className="form-control"
            {...register("rePassword")}
          />
          {errors.rePassword && (
            <p className="text-danger">{errors.rePassword.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label fw-bold">
            Phone
          </label>
          <input
            type="text"
            className="form-control"
            id="phone"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-danger">{errors.phone.message}</p>
          )}
        </div>
        <button
          type="submit"
          className="btn btn-warning mx-auto d-block fw-bold text-white mt-4"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default SignUp;
