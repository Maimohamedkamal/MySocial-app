import { GetToken } from '@/GetToken/GetMyToken'
import SinglePost from '../_Component/SinglePost'
import { Post } from '@/Schema/AllPostsSchema'
export  default async function bookmarked() {
const usertoken= await  GetToken()

const response= await fetch(`https://route-posts.routemisr.com/users/bookmarks`,{
  method:'GET',
headers:{
  Authorization:`Bearer ${usertoken?.token}`

}
})
const payload= await response.json()
console.log(payload.data.bookmarks)

const bookmarks=payload.data.bookmarks


  return (
    <div>

 {bookmarks.map((post:Post)=>{
  return <div key={post._id} className='w-[80%] md:w-[40%] mx-auto my-20'>
    <SinglePost post={post}/>
  </div>
 })}
        

    </div>
  )
}
