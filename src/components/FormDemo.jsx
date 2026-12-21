import { useForm } from "react-hook-form";

function FormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  //console.log("errors is ",errors)
  const onFormSubmit = (userObj) => {
    console.log(userObj);
  };

  return (
    <div>
      <h1 className="text-4xl text-gray-400">User Registration form</h1>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="max-w-md mx-auto mt-10 p-6 border  rounded space-y-5"
      >
        {/* username */}
        <input
          type="text"
          {...register("username", {
            required: "Username is mandatory",
            minLength: { value: 4, message: "Min length is 4 chars" },
            maxLength: { value:6, message :"Max length is 6 chars"}
          })}
          className="w-full border rouded p-2"
          placeholder="Username"
        />
        {/* validation error message of username field */}
        {errors.username && (
          <p className="text-red-500">{errors.username.message}</p>
        )}
        {/* email */}
        <input
          type="email"
          {...register("email")}
          className="w-full border rouded p-2"
          placeholder="Email"
        />
        {/* password */}
        <input
          type="password"
          {...register("password")}
          className="w-full border rouded p-2"
          placeholder="Password"
        />
        {/* submit button */}
        <button type="submit" className="bg-sky-300 px-4 py-2">
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormDemo;

// Validation rules

// required
// minLength, maxLength
// min, max
// pattern (regex)

// <button type="button" onClick = {}>test</button>.  ---->onClick

// <button type="submit">test</button> -----> onSubmit
