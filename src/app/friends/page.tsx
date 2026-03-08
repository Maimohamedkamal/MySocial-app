import Image from "next/image";
import Follow from "../_Component/Follow/Follow";
import UserProfile from "../_Component/GetUserAllPeoble/GetUserAllPeoble";
import GetFollowSuggestion from "@/FollowSuggestionActions";

export default async function FollowSuggestion() {
  
  const  suggestions=await GetFollowSuggestion(40)
  
  return (
    <div>
      <div className=" w-full">
        <UserProfile />
      </div>
      <div className="w-full text-center my-5  mx-auto rounded-xl    shadow p-1">
        <h2 className="text-xl text-center font-semibold mb-2 my-3">
          People You May Know
        </h2>
        <div className="space-y-2  w-[90%]  text-center flex flex-wrap  mx-auto">
          {suggestions?.map((user) => (
            <div key={user._id} className=" w-full sm:w-1/2   md:w-1/3 lg:w-1/4 p-3   ">
              <div
                key={user._id}
                className=" border border-blue-700 rounded-md p-3 flex mx-auto items-center gap-2"
              >
                <div className="flex items-center gap-3">
                  <Image
                  width={50}
                  height={50}
                  loading="lazy"
                    src={user?.photo}
                    alt={user?.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-400"
                  />
                  <div>
                    <p className="font-semibold">{user?.name}</p>
                    {user?.name && (
                      <p className="text-gray-500 text-sm">@{user?.name}</p>
                    )}
                    {user?.mutualFollowersCount !== undefined &&
                      user?.mutualFollowersCount > 0 && (
                        <div className="flex flex-col justify-between items-center  w-50 ">
                          <p className="text-gray-400 text-xs my-2">
                            {user?.mutualFollowersCount} mutual followers{" "}
                          </p>

                          <Follow userId={user?._id} />
                        </div>
                      )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
