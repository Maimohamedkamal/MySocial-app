// "use client";
// import { GetToken } from "@/GetToken/GetMyToken";
// import { useState, useEffect } from "react";

// export default function Follow({ userId }: { userId: string }) {
//   const [Follow, setFollow] = useState(false);
//   const [loading, setLoading] = useState(true);

//   async function fetchFollowState() {
//     const usertoken = await GetToken();
//     const response = await fetch(
//       `https://route-posts.routemisr.com/users/${userId}/profile`,
//       {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${usertoken?.token}`,
//         },
//       },
//     );

//     const payload = await response.json();
//     setFollow(payload?.data?.isFollowing);
//     setLoading(false);
//   }

//   async function AddFollow() {
//     const usertoken = await GetToken();
//     const response = await fetch(
//       `https://route-posts.routemisr.com/users/${userId}/follow`,
//       {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${usertoken?.token}`,
//         },
//       },
//     );

//     const payload = await response.json();
//     console.log(payload);
//     if (payload.success === true) {
//       setFollow(payload.data.following);
//     }
//   }

//   useEffect(() => {
//     fetchFollowState();

    
//   }, [userId]);

//   if (loading) return null;

//   return (
//     <div>
//       {Follow ? (
//         <button
//           onClick={AddFollow}
//           className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500 transition"
//         >
//           Unfollow
//         </button>
//       ) : (
//         <button
//           onClick={AddFollow}
//           className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition"
//         >
//           Follow
//         </button>
//       )}
//     </div>
//   );
// }



























"use client";

import { GetToken } from "@/GetToken/GetMyToken";
import { useState, useEffect } from "react";

export default function Follow({ userId }: { userId: string }) {
  const [follow, setFollow] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    let isMounted = true;

    const fetchFollowState = async () => {
      try {
        const usertoken = await GetToken();

        const response = await fetch(
          `https://route-posts.routemisr.com/users/${userId}/profile`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${usertoken?.token}`,
            },
          }
        );

        const payload = await response.json();

        if (isMounted) {
          setFollow(payload?.data?.isFollowing ?? false);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching follow state:", error);
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFollowState();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  async function handleFollow() {
    // Optimistic Update (UI سريع)
    setFollow((prev) => !prev);

    try {
      const usertoken = await GetToken();

      const response = await fetch(
        `https://route-posts.routemisr.com/users/${userId}/follow`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${usertoken?.token}`,
          },
        }
      );

      const payload = await response.json();

      if (!payload.success) {
        // Rollback لو حصل خطأ
        setFollow((prev) => !prev);
      }
    } catch (error) {
      console.error("Error updating follow state:", error);
      setFollow((prev) => !prev); // rollback
    }
  }

  if (loading) return null;

  return (
    <div>
      <button
        onClick={handleFollow}
        className={`px-3 py-1 rounded text-white transition ${
          follow
            ? "bg-gray-400 hover:bg-gray-500"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {follow ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}