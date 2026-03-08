import Follow from '@/app/_Component/Follow/Follow'
import { authOptions } from '@/auth'
import { GetToken } from '@/GetToken/GetMyToken'
import { PostLikes } from '@/Schema/PostLikesSchema'
import { getServerSession } from 'next-auth'
import Image from 'next/image'

export default async function getAllLikes({params}:{params:Promise<{id:string}>}) {
  const session=await getServerSession(authOptions)
  const id= await params
  const postId=id.id
  console.log(postId)
   const usertoken= await GetToken()
const response= await fetch(`https://route-posts.routemisr.com/posts/${postId}/likes?page=1&limit=20`,{
    method:'GET',
headers:{
  Authorization:`Bearer ${usertoken?.token}`

}  

})

const payload:PostLikes= await response.json()


  return (
    <div className="grid my-20 mx-auto grid-cols-1 gap-4">
        
      {payload?.data?.likes?.map((user) => (
        <div 
          key={user._id}
          className="flex w-1/2 mx-auto my-3 items-center gap-3 p-3 rounded-xl shadow-md hover:shadow-lg transition bg-white"
        >
          <Image
          width={50}
          height={50}
          loading='lazy'
            src={user.photo}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-800">{user.name}</span>
            <span className="text-gray-500 text-sm">@{user.username}</span>
            
             {session?.user._id!==user._id?<Follow userId={user._id}/>:""}    

          </div>

        </div>
     ))}
    </div>
  )
}
