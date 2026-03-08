"use client";

import { useForm } from "react-hook-form";
import { GetToken } from "@/GetToken/GetMyToken";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function CreatePost() {

   const router= useRouter()

interface Values{
    body:string,
        image:string
}

  const form=useForm<Values>({
    defaultValues:{
        body:"",
        image:""
    }
  })


const { register,handleSubmit}=form

async function handleCreatePost(value:Values){

console.log(value)
const token=await GetToken()
 const formdata=new FormData()
 formdata.append('body',value.body)
 formdata.append('image',value.image[0])
const response= await  fetch('https://route-posts.routemisr.com/posts',{
    method:'POST',
    headers:{Authorization:`Bearer ${token?.token} `},
     body:formdata   

})
const payload= await response.json()
console.log(payload)
if(payload.success==true){
 toast.success(payload.message, { position: "top-center", autoClose: 2000 });
router.push('/profile')
}
if(payload.success==false){
 toast.error(payload.message, { position: "top-center", autoClose: 2000 });
}

}
  return (
    <form onSubmit={handleSubmit(handleCreatePost)} className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-4 my-20">
      
      <div className="flex items-center gap-3">
     
        <textarea
          placeholder="What's on your mind?"
          className="w-full resize-none border-none outline-none text-gray-700"
          rows={2}
         {...register('body')}

        />
      </div>

      <div className="flex justify-between items-center mt-4 border-t pt-3">
        <label className="cursor-pointer text-blue-600 font-medium">
          📷 Add Photo
          <input
            type="file"
            {...register('image')}
           
          />
        </label>

        <button
        type="submit"
          className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700"
        >
          Post
        </button>
      </div>
    </form>
  );
}