import Follow from "../Follow/Follow";
import Image from "next/image";
import GetFollowSuggestion from "@/FollowSuggestionActions";

export default async function FollowSuggestion() {
  
  const suggestions= await GetFollowSuggestion(9)

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl fixed    shadow p-1">
      <h2 className="  font-bold mb-1">People You May Know</h2>
      <div className="space-y-1">
        {suggestions?.map((user) => (
          <div
            key={user?._id}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-3">
              <Image
              height={40}
              width={40}
              loading="lazy"
                src={user?.photo}
                alt={user?.name}
                className="w-11 h-11 rounded-full object-cover border-2 border-gray-200"
              />
              <div >
                <p className="font-semibold">{user?.name}</p>
             
                {user?.mutualFollowersCount !== undefined &&
                  user?.mutualFollowersCount > 0 && (
                    <div className="flex justify-between items-center  w-50 ">
                      {" "}
                      <p className="text-gray-400 text-xs ">
                        {user.mutualFollowersCount} mutual followers{" "}
                      </p>
<div className=" me-0 "><Follow userId={user._id} /></div>

                    </div>
                  )}
              </div>
            </div>
          </div>
        ))}
      </div>
    
    </div>
  );
}
