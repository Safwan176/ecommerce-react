import { useForm } from "react-hook-form";
import useLogin from "../hooks/useLogin";

interface LoginFormData {
  username: string;
  password: string;
}

const Login = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid, isSubmitted, touchedFields },
  } = useForm<LoginFormData>();

  const { mutate } = useLogin()

  function onSubmit(data: LoginFormData) {
    mutate(data)
  }

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Username"
          {...register("username", {
            required: "Username is required",
          })}
        />
        {errors.username && (isSubmitted || touchedFields.username) && (
          <p style={{ color: "red" }}>
            {errors.username.message}
          </p>
        )}

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
          })}
        />
        {errors.password && (isSubmitted || touchedFields.password) && (
          <p style={{ color: "red" }}>
            {errors.password.message}
          </p>
        )}

        <button disabled={!isValid}>Login</button>
      </form>
    </div>
  );
};

export default Login;