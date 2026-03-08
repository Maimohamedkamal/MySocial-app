"use client";
import { RegisterSchema, RegisterType } from "@/Schema/RegisterSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
export default function Register() {
 const router=useRouter()
 const form=useForm<RegisterType>({
    defaultValues:{
      name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    gender: undefined,
    password: "",
    rePassword: "",
  },
  resolver:zodResolver(RegisterSchema)

  
})

const { register,handleSubmit,formState}=form

async function handleRegister(value:RegisterType){
console.log(value)
const response= await fetch('https://route-posts.routemisr.com/users/signup',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(value)
})
const payload= await response.json()



if(payload.success==true){
toast.success(payload.message, {
position: "top-center",
autoClose: 2000,

});

  router.push('/login')



}

else if(payload.success==false){
toast.error(payload.message, {
position: "top-center",
autoClose: 2000,

});



}


}

  return (
    <div className="mx-auto w-[70%] mt-15 flex items-center justify-center bg-gray-100">
      <div className="bg-white p-2 my-4  rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Create Account</h2>

     
        <form className="space-y-2" onSubmit={handleSubmit(handleRegister)} >

          <input
            type="text"
            {...register('name')}
            placeholder="Full Name"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.name&&formState.touchedFields.name?<p>{formState.errors.name.message}</p>:""}</p>

          <input
            type="text"
            placeholder="Username"
            {...register('username')}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.username&&formState.touchedFields.username?<p>{formState.errors.username.message}</p>:""}</p>

          <input
            type="email"
            placeholder="Email"
            {...register('email')}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="date"
            placeholder="dateOfBirth"
            {...register('dateOfBirth')}

            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.dateOfBirth&&formState.touchedFields.dateOfBirth?<p>{formState.errors.dateOfBirth.message}</p>:""}</p>

          <select
            {...register('gender')}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        <p className=' text-center text-red-600'>{formState.errors.gender&&formState.touchedFields.gender?<p>{formState.errors.gender.message}</p>:""}</p>

          <input
            type="password"
            placeholder="Password"
            {...register('password')}


            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.password&&formState.touchedFields.password?<p>{formState.errors.password.message}</p>:""}</p>

          <input
            type="password"
            placeholder="Confirm Password"
            {...register('rePassword')}
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.rePassword&&formState.touchedFields.rePassword?<p>{formState.errors.rePassword.message}</p>:""}</p>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}












