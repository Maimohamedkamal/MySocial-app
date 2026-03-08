import Link from "next/link";
import { FaFacebook,FaHome, FaUserFriends, } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import Image from "next/image";
import { GetToken } from "@/GetToken/GetMyToken";
import SignOut from "../SignOut/SignOut";
import NotificationBadge from "../UnReadCount/UnReadCount";


export default async function Navbar() {

const usertoken= await  GetToken()
console.log(usertoken?.token)


 
const response= await fetch('https://route-posts.routemisr.com/users/profile-data',{
  method:'GET',
headers:{
  'Content-Type':'application/json',
  Authorization:`Bearer ${usertoken?.token}`

}
})

const payload=await response.json()
console.log(payload?.data?.user)

const user=payload?.data?.user


const session = await getServerSession(authOptions)
  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between fixed w-full top-0 z-50">

      <div className="flex items-center gap-3">

        <FaFacebook className="text-blue-600 text-4xl cursor-pointer" />

{session &&   <Link href='/createPost' className="bg-gray-100 px-3 py-2 rounded-full flex items-center">
          <input
            type="text"
            placeholder="What's on your mind?"
            className="bg-transparent outline-none text-sm w-40"
          />
        </Link>}
     
     
      </div>

{session?
  <div className="hidden md:flex  items-center gap-5 text-gray-500">
        <Link href='/'>  <FaHome className="text-2xl cursor-pointer hover:text-blue-600" /></Link>
        <Link href='/friends'> <FaUserFriends className="text-2xl cursor-pointer hover:text-blue-600" /></Link>
        <Link href='/profile'> <CgProfile className="text-2xl cursor-pointer hover:text-blue-600" /> </Link>

        <Link href='/notifications'  className=" my-1 cursor-pointer">
          <NotificationBadge/>
        </Link>

<SignOut/>

  <Link href='/profile' className="w-11 h-11 text-white border-2 border-blue-900 rounded-full  flex items-center justify-center font-bold cursor-pointer">
<Image 
loading="eager"
  src={user?.photo || '/default-avatar.png'} 
  alt='userphoto' 
  className="rounded-full" 
  height={100} 
  width={100} 
/>        </Link>
      </div>


:   
  <div className="flex items-center gap-4">
        
        <Link href='/register' >Register </Link>

        <Link href='/login' > Login </Link>

       



      </div>}
    
 

    </nav>
  );
}








