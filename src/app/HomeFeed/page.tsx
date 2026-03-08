import { GetToken } from "@/GetToken/GetMyToken";
import { AllPosts } from "@/Schema/AllPostsSchema";
import SinglePost from "../_Component/SinglePost";

export default async function HomeFeed() {
  const usertoken = await GetToken();

  const response = await fetch(
    "https://route-posts.routemisr.com/posts/feed?only=following&limit=20",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload: AllPosts = await response.json();
  const posts = payload?.data?.posts;
  return (
    <div>
      {posts.map((post) => {
        return <div className="w-[80%] md:w-[40%]  mx-auto my-20"  key={post._id}><SinglePost key={post._id} post={post} /></div>;
      })}
    </div>
  );
}
