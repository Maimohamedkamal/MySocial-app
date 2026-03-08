"use client";
import { GetToken } from "@/GetToken/GetMyToken";
import { ChangePasswordSchema, ChangePasswordType } from "@/Schema/ChangePasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
export default function Register() {
 const router=useRouter()
 const form=useForm<ChangePasswordType>({
    defaultValues:{
   
    password: "",
    newPassword: "",
  },
  resolver:zodResolver(ChangePasswordSchema)

  
})

const { register,handleSubmit,formState}=form

async function handleChangePassword(value:ChangePasswordType){
  const usertoken= await  GetToken()
console.log(value)
const response= await fetch('https://route-posts.routemisr.com/users/change-password',{
    method:'PATCH',
    headers:{'Content-Type':'application/json',  Authorization:`Bearer ${usertoken?.token}`},
    body:JSON.stringify(value)
})
const payload= await response.json()
console.log(payload)
console.log(payload.data.token)


if(payload.success==true){
toast.success('The password has been changed successfully', {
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
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Change Password</h2>

     
        <form className="space-y-2" onSubmit={handleSubmit(handleChangePassword)} >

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
            placeholder="newPassword"
            {...register('newPassword')}


            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        <p className=' text-center text-red-600'>{formState.errors.newPassword&&formState.touchedFields.newPassword?<p>{formState.errors.newPassword.message}</p>:""}</p>

          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Change
          </button>
        </form>
      </div>
    </div>
  );
}












