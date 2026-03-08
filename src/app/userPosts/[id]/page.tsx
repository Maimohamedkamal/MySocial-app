import { GetToken } from "@/GetToken/GetMyToken";

import SinglePost from "@/app/_Component/SinglePost";
export default async function PostDetailes({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const postId = await params;


  const usertoken = await GetToken();

  const response = await fetch(
    `https://route-posts.routemisr.com/posts/${postId?.id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload = await response.json();

  const post = payload.data.post;

  return (

<div className=" w-[80%] md:w-[40%] mx-auto my-20">
    <SinglePost  post={post}/>

</div>
   
  );
}
