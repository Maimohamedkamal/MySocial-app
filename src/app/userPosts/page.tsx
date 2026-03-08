import { authOptions } from "@/auth";
import { GetToken } from "@/GetToken/GetMyToken";
import { getServerSession } from "next-auth";
import SinglePost from "../_Component/SinglePost";
import { Post } from "@/Schema/AllPostsSchema";

export default async function UserPosts() {
  const usertoken = await GetToken();

  const session = await getServerSession(authOptions);
  const response = await fetch(
    `https://route-posts.routemisr.com/users/${session?.user._id}/posts`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload = await response.json();
  const posts = payload?.data?.posts;

  return(
    <div>
{posts.map((post:Post)=>{
  return <div key={post._id} className="w-[80%] mx-auto md:w-[40%] my-20"><SinglePost key={post._id} post={post}/></div>
 
})}

    </div>
  )
}
