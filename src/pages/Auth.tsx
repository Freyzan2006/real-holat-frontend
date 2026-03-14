import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Input } from "../components/ui/input";

type FormData = {
  firstName: string 
  lastName: string
}

const Auth = () => {
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()
  const onSubmit = handleSubmit((data) => console.log(data))
  // firstName and lastName will have correct type

  return (
    <form onSubmit={onSubmit} className="max-w-xs m-[0,auto]">
      <label>First Name</label>
      <Input {...register("firstName")} />
      <label>Last Name</label>
      <Input {...register("lastName")} />
      <button
        type="button"
        onClick={() => {
          setValue("lastName", "luo") // ✅
          setValue("firstName", true) // ❌: true is not string
          errors.bill // ❌: property bill does not exist
        }}
      >
        SetValue
      </button>
    </form>
  )
};

export default Auth;
