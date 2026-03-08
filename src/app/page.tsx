import { GetToken } from "@/GetToken/GetMyToken";
import Link from "next/link";
import FollowSuggestion from "./_Component/followSuggestion/page";
import { AllPosts } from "@/Schema/AllPostsSchema";
import SinglePost from "./_Component/SinglePost";
import { FaUser } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaNewspaper } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { FaStore } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";









export default async function Home() {
  const usertoken = await GetToken();


  const response = await fetch("https://route-posts.routemisr.com/posts", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${usertoken?.token}`,
    },
  });

  const payload:AllPosts = await response.json();
  const posts = payload?.data?.posts;

  return (
    <div>
      <div className="bg-gray-100 min-h-screen max-w-7xl mx-auto my-3 px-4 overflow-x-hidden">
        <div className="pt-16 grid grid-cols-12 gap-4 px-6">
          <div className="hidden md:block col-span-3">
            <div className="bg-white p-4 rounded-xl shadow   w-70 fixed">
           <ul className="space-y-3 text-[17px] font-medium">

      <li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
        <FaUser className="text-blue-600 text-xl" />
        Profile
      </li>

      <li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
        <FaUserFriends className="text-blue-600 text-xl" />
        Friends
      </li>

      <li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
        <FaUsers className="text-blue-600 text-xl" />
        Groups
      </li>

      <li>
        <Link
          href="/HomeFeed"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100"
        >
          <FaNewspaper className="text-blue-600 text-xl" />
          Feed
        </Link>
      </li>

      <li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
        <FaCalendarAlt className="text-blue-600 text-xl" />
        Events
      </li>

      <li>
        <Link
          href="/bookmarks"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100"
        >
          <FaBookmark className="text-blue-600 text-xl" />
          Saved
        </Link>
      </li>
<li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
  <FaClock className="text-blue-600 text-xl" />
  Memories
</li>

<li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
  <FaFlag className="text-blue-600 text-xl" />
  Pages
</li>

<li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
  <FaVideo className="text-blue-600 text-xl" />
  Videos
</li>
      <li className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100">
        <FaStore className="text-blue-600 text-xl" />
        Marketplace
      </li>

    </ul>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 space-y-4">
            <Link href="/createPost" className=" my-1 rounded-xl shadow">
              <input
                type="text"
                placeholder="What's on your mind?"
                className="w-full bg-white p-2  rounded-md outline-none"
              />
            </Link>

            {posts?.map((post) => {
              return <SinglePost key={post._id} post={post} />;
            })}
          </div>

          <div className="hidden lg:block col-span-3">
            <div className=" rounded-xl shadow">
              <FollowSuggestion />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
