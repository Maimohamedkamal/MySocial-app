import { GetToken } from "@/GetToken/GetMyToken";
import Image from "next/image";

import UserPosts from "../userPosts/page";
import SettingOptions from "../setting/page";

export default async function Profile() {
  const usertoken = await GetToken();

  const response = await fetch(
    "https://route-posts.routemisr.com/users/profile-data",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload = await response?.json();
  const user = payload?.data?.user;

  return (
 <div>
     <div className="flex flex-col items-center w-[80%] md:w-1/2 mx-auto  justify-center p-3">
      <div className="w-full  max-w-md bg-gray-100 my-20 rounded-3xl shadow-md p-2 text-center">
        <SettingOptions />
        <div className="flex justify-center">
          <Image
            height={100}
            width={100}
            src={user?.photo}
            alt={user?.name || "user image"}
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-lg"
          />
        </div>

        <h2 className="mt-4 text-2xl font-bold">{user?.name}</h2>
        <p className="text-gray-500">@{user?.username}</p>

        <div className="flex justify-center gap-8 mt-3 text-gray-700">
          <div className="flex gap-1 items-center">
            <p className="font-bold text-lg">{user?.followersCount}</p>
            <p className="text-sm">Followers</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="font-bold text-lg">{user?.followingCount}</p>
            <p className="text-sm">Following</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="font-bold text-lg">{user?.bookmarksCount}</p>
            <p className="text-sm">Bookmarks</p>
          </div>
        </div>

        <div className="my-6 border-t"></div>

        <div className="space-y-2 my-3 text-sm text-gray-700">
          <p>
            <b>Email:</b> {user?.email}
          </p>
          <p>
            <b>Date of Birth:</b>{" "}
            {new Date(user?.dateOfBirth).toLocaleDateString()}
          </p>
          <p>
            <b>Gender:</b> {user?.gender}
          </p>
        </div>
      </div>
     
    </div>
  <UserPosts/>
 </div>
  );
}
