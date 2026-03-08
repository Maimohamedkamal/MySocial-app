import { authOptions } from "@/auth";
import { GetToken } from "@/GetToken/GetMyToken";
import { Follower, Following, UserProfileInfo } from "@/Schema/UserProfileSchema";
import { getServerSession } from "next-auth";
import Image from "next/image";

export default async function UserProfile() {
  const usertoken = await GetToken();
  const session = await getServerSession(authOptions);
  const userId = session?.user?._id;

  const response = await fetch(
    `https://route-posts.routemisr.com/users/${userId}/profile`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${usertoken?.token}`,
      },
    }
  );

  const payload:UserProfileInfo = await response.json();
  const user = payload?.data?.user;


  return (
    <div className="p-4 bg-gray-100 my-20 border rounded-md w-[90%] mx-auto shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <Image
        height={100}
        width={100}
        loading="eager"
          src={user?.photo || "/default-profile.png"}
          alt={user?.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h2 className="text-xl font-bold">{user?.name}</h2>
          <p className="text-gray-500">@{user?.username}</p>
          <p className="text-gray-500">{user?.email}</p>
        </div>
      </div>

   

      {/* المتابعين */}
      <div className="mb-4">
        <h3 className="font-semibold">followers ({user?.followersCount})</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {user?.followers?.map((f:Follower) => (
            <div
              key={f?._id}
              className="flex flex-col items-center text-center w-20"
            >
              <Image
              height={40}
              width={40}
              loading="eager"
                src={f?.photo || "/default-profile.png"}
                alt={f?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-sm">{f?.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold"> Following ({user?.followingCount})</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {user?.following?.map((f:Following) => (
            <div
              key={f?._id}
              className="flex flex-col items-center text-center w-20"
            >
              <Image
              width={100}
              height={100}
                      loading="eager"

                src={f?.photo || "/default-profile.png"}
                alt={f?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-sm">{f?.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}