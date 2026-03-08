'use client'
import { GetToken } from '@/GetToken/GetMyToken'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export default  function UploadPhoto() {

  const router=useRouter()

  interface Value{
    photo:string
  }
   const form= useForm<Value>({
        defaultValues:{
            photo:""
        }
    })
const{ register,handleSubmit}=form

async function handlePhoto(value:Value){
   const formdata= new FormData()
   formdata.append('photo',value.photo[0])

    console.log(value.photo[0])
 const usertoken=  await GetToken()
 console.log(usertoken?.token)
 const response= await fetch('https://route-posts.routemisr.com/users/upload-photo',{
    method:'PUT',
    headers:{ Authorization:`Bearer ${usertoken?.token}`},
    body:formdata

})

const payload=await response.json()
console.log(payload)
if(payload.success==true){
     toast.success(payload.message, { position: "top-center", autoClose: 2000 });
router.push('/profile')

}
}


  return (
    <form className='my-30 flex flex-col text-center bg-gray-100 w-1/2 mx-auto p-10 rounded-2xl' onSubmit={handleSubmit(handlePhoto)}>
     <h3 className=' text-xl font-semibold my-3'>Upload Profile Photo</h3>
      <input className=' border border-blue-500 rounded-2xl p-2 my-3 w-full mx-auto ' type="file" {...register('photo')} />
      <button className=' bg-blue-500 p-2 w-1/3 mx-auto rounded text-white' type='submit'>Upload</button>
    </form>
  )
}
