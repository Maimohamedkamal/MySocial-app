
'use client'
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, LoginType } from "@/Schema/LoginSchema";
import { toast } from "react-toastify";

export default function LoginPage() {

  const form = useForm<LoginType>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(LoginSchema),
  });

  const { register, handleSubmit, formState } = form;

  async function handleLogin(values: LoginType) {
    const result = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
      callbackUrl: "/",
    });

    if (result?.ok) {
      toast.success("Login successful!", { position: "top-center", autoClose: 1000 });
      window.location.href='/'
    } else {
      toast.error("Invalid email or password", { position: "top-center", autoClose: 1000 });
    }
  }

   return (
    <div className="mx-auto min-h-screen w-[70%]  flex items-center justify-center bg-gray-100">
      <div className="bg-white p-2 my-4  rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Login Now</h2>

     
        <form className="space-y-2" onSubmit={handleSubmit(handleLogin)} >

        
          <input
            type="email"
            placeholder="Email"
            {...register('email')}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            {...register('password')}


            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.password&&formState.touchedFields.password?<p>{formState.errors.password.message}</p>:""}</p>

         
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );

}