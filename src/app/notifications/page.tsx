// "use client";

// import { GetToken } from "@/GetToken/GetMyToken";
// import { useEffect, useState } from "react";
// import MarkedAll from "../_Component/MarkedAll/MarkedAll";
// import { AllNotification, Notification } from "@/Schema/NotificationSchema";
// import { timeSince } from "@/dateAction";


// const Notifications = () => {
//   const [notifications, setNotifications] = useState<Notification[]>([]);
//   const [unreadCount, setUnreadCount] = useState(0);

//   const fetchNotifications = async () => {
//     const token = await GetToken();
//     try {
//       const res = await fetch(
//         "https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=30",
//         {
//           method: "GET",
//           headers: { Authorization: `Bearer ${token?.token}` },
//         },
//       );

//       const data:AllNotification = await res.json();
    
//       let notis = data?.data.notifications || [];

//       const deletedIds = JSON.parse(
//         localStorage.getItem("deletedNotifications") || "[]",
//       );
//       notis = notis.filter((n:Notification) => !deletedIds.includes(n._id));

//       setNotifications(notis);
//       updateUnread(notis);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const updateUnread = (data: Notification[]) => {
//     const count = data.filter((n) => !n.isRead).length;
//     setUnreadCount(count);
//   };

//   const markAsRead = async (id: string) => {
//     const token = await GetToken();

//     try {
//       const marked = await fetch(
//         `https://route-posts.routemisr.com/notifications/${id}/read`,
//         {
//           method: "PATCH",
//           headers: { Authorization: `Bearer ${token?.token}` },
//         },
//       );
//       const res = await marked.json();
//       console.log(res);

//       const updated = notifications.map((n) =>
//         n._id === id ? { ...n, isRead: true } : n,
//       );
//       setNotifications(updated);
//       updateUnread(updated);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const deleteNotification = (id: string) => {
//     const updated = notifications.filter((n) => n._id !== id);
//     setNotifications(updated);
//     updateUnread(updated);

//     const deletedIds = JSON.parse(
//       localStorage.getItem("deletedNotifications") || "[]",
//     );
//     localStorage.setItem(
//       "deletedNotifications",
//       JSON.stringify([...deletedIds, id]),
//     );
//   };

//   useEffect(() => {
//     fetchNotifications();

//     const interval = setInterval(() => {
//       fetchNotifications();
//     }, 10000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="p-4 my-20 w-3/4  md:w-1/2  mx-auto">
//       <div className=" flex justify-between items-center my-2">
//         <p className="mb-2  text-gray-700">
//           Unread notifications: {unreadCount}
//         </p>
//         {unreadCount > 0 ? <MarkedAll /> : ""}
//       </div>
//       <div className="space-y-2">
//         {notifications.map((noti) => (
//           <div
//             key={noti._id}
//             className={`p-2 border rounded ${
//               noti.isRead ? "bg-gray-100" : "bg-white"
//             } flex justify-between items-center`}
//           >
//             <div className="flex items-center gap-2">
//               <img
//                 src={noti.actor.photo}
//                 alt={noti.actor.name}
//                 className="w-8 h-8 rounded-full"
//               />
//               <div>
//                 <p className="text-sm">
//                   <strong>{noti.actor.name}</strong>{" "}
//                   {noti.type === "like_post"
//                     ? "liked your post"
//                     : "commented on your post"}
//                 </p>
//                 <p className="text-xs text-gray-500">
//                   {timeSince(noti.createdAt)}
//                 </p>
//               </div>
//             </div>
//             <div className="flex gap-2">
//               {!noti.isRead && (
//                 <button
//                   onClick={() => markAsRead(noti._id)}
//                   className="text-blue-500 text-xs"
//                 >
//                   Mark as Read
//                 </button>
//               )}
//               <button
//                 onClick={() => deleteNotification(noti._id)}
//                 className="text-red-500 text-xs"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Notifications;








// "use client";

// import { GetToken } from "@/GetToken/GetMyToken";
// import { useEffect, useState, useCallback } from "react";
// import MarkedAll from "../_Component/MarkedAll/MarkedAll";
// import { AllNotification, Notification } from "@/Schema/NotificationSchema";
// import { timeSince } from "@/dateAction";

// const Notifications = () => {
//   const [notifications, setNotifications] = useState<Notification[]>([]);
//   const [unreadCount, setUnreadCount] = useState(0);

//   // تحديث عدد الاشعارات الغير مقروءة
//   const updateUnread = useCallback((data: Notification[]) => {
//     const count = data.filter((n) => !n.isRead).length;
//     setUnreadCount(count);
//   }, []);

//   // جلب الاشعارات
//   const fetchNotifications = useCallback(async () => {
//     const token = await GetToken();
//     try {
//       const res = await fetch(
//         "https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=30",
//         {
//           method: "GET",
//           headers: { Authorization: `Bearer ${token?.token}` },
//         }
//       );

//       const data: AllNotification = await res.json();
//       let notis = data?.data.notifications || [];

//       const deletedIds = JSON.parse(
//         localStorage.getItem("deletedNotifications") || "[]"
//       );
//       notis = notis.filter((n: Notification) => !deletedIds.includes(n._id));

//       setNotifications(notis);
//       updateUnread(notis);
//     } catch (err) {
//       console.error(err);
//     }
//   }, [updateUnread]);

//   // تمييز الاشعارات كمقروءة
//   const markAsRead = useCallback(
//     async (id: string) => {
//       const token = await GetToken();
//       try {
//         const marked = await fetch(
//           `https://route-posts.routemisr.com/notifications/${id}/read`,
//           {
//             method: "PATCH",
//             headers: { Authorization: `Bearer ${token?.token}` },
//           }
//         );
//         await marked.json();

//         const updated = notifications.map((n) =>
//           n._id === id ? { ...n, isRead: true } : n
//         );
//         setNotifications(updated);
//         updateUnread(updated);
//       } catch (err) {
//         console.error(err);
//       }
//     },
//     [notifications, updateUnread]
//   );

//   // حذف الاشعارات
//   const deleteNotification = useCallback(
//     (id: string) => {
//       const updated = notifications.filter((n) => n._id !== id);
//       setNotifications(updated);
//       updateUnread(updated);

//       const deletedIds = JSON.parse(
//         localStorage.getItem("deletedNotifications") || "[]"
//       );
//       localStorage.setItem(
//         "deletedNotifications",
//         JSON.stringify([...deletedIds, id])
//       );
//     },
//     [notifications, updateUnread]
//   );

//   // useEffect للـ polling
//   useEffect(() => {
//     fetchNotifications();
//     const interval = setInterval(() => fetchNotifications(), 10000);
//     return () => clearInterval(interval);
//   }, [fetchNotifications]);

//   return (
//     <div className="p-4 my-20 w-3/4 md:w-1/2 mx-auto">
//       <div className="flex justify-between items-center my-2">
//         <p className="mb-2 text-gray-700">
//           Unread notifications: {unreadCount}
//         </p>
//         {unreadCount > 0 && <MarkedAll />}
//       </div>
//       <div className="space-y-2">
//         {notifications.map((noti) => (
//           <div
//             key={noti._id}
//             className={`p-2 border rounded ${
//               noti.isRead ? "bg-gray-100" : "bg-white"
//             } flex justify-between items-center`}
//           >
//             <div className="flex items-center gap-2">
//               <img
//                 src={noti.actor.photo}
//                 alt={noti.actor.name}
//                 className="w-8 h-8 rounded-full"
//               />
//               <div>
//                 <p className="text-sm">
//                   <strong>{noti.actor.name}</strong>{" "}
//                   {noti.type === "like_post"
//                     ? "liked your post"
//                     : "commented on your post"}
//                 </p>
//                 <p className="text-xs text-gray-500">
//                   {timeSince(noti.createdAt)}
//                 </p>
//               </div>
//             </div>
//             <div className="flex gap-2">
//               {!noti.isRead && (
//                 <button
//                   onClick={() => markAsRead(noti._id)}
//                   className="text-blue-500 text-xs"
//                 >
//                   Mark as Read
//                 </button>
//               )}
//               <button
//                 onClick={() => deleteNotification(noti._id)}
//                 className="text-red-500 text-xs"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Notifications;











"use client";

import { GetToken } from "@/GetToken/GetMyToken";
import { useEffect, useState, useCallback } from "react";
import MarkedAll from "../_Component/MarkedAll/MarkedAll";
import { AllNotification, Notification } from "@/Schema/NotificationSchema";
import { timeSince } from "@/dateAction";
import Image from "next/image";

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // تحديث عدد الاشعارات الغير مقروءة
  const updateUnread = useCallback((data: Notification[]) => {
    const count = data.filter((n) => !n.isRead).length;
    setUnreadCount(count);
  }, []);

  // جلب الاشعارات
  const fetchNotifications = useCallback(async () => {
    const token = await GetToken();
    try {
      const res = await fetch(
        "https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=30",
        {
          method: "GET",
          headers: { Authorization: `Bearer ${token?.token}` },
        }
      );

      const data: AllNotification = await res.json();
      let notis = data?.data.notifications || [];

      const deletedIds = JSON.parse(
        localStorage.getItem("deletedNotifications") || "[]"
      );
      notis = notis.filter((n: Notification) => !deletedIds.includes(n._id));

      setNotifications(notis);
      updateUnread(notis);
    } catch (err) {
      console.error(err);
    }
  }, [updateUnread]);

  // تمييز الاشعارات كمقروءة
  const markAsRead = useCallback(
    async (id: string) => {
      const token = await GetToken();
      try {
        const marked = await fetch(
          `https://route-posts.routemisr.com/notifications/${id}/read`,
          {
            method: "PATCH",
            headers: { Authorization: `Bearer ${token?.token}` },
          }
        );
        await marked.json();

        const updated = notifications.map((n) =>
          n._id === id ? { ...n, isRead: true } : n
        );
        setNotifications(updated);
        updateUnread(updated);
      } catch (err) {
        console.error(err);
      }
    },
    [notifications, updateUnread]
  );

  // حذف الاشعارات
  const deleteNotification = useCallback(
    (id: string) => {
      const updated = notifications.filter((n) => n._id !== id);
      setNotifications(updated);
      updateUnread(updated);

      const deletedIds = JSON.parse(
        localStorage.getItem("deletedNotifications") || "[]"
      );
      localStorage.setItem(
        "deletedNotifications",
        JSON.stringify([...deletedIds, id])
      );
    },
    [notifications, updateUnread]
  );

  // useEffect للـ polling بدون warning
  useEffect(() => {
    const fetchData = async () => {
      await fetchNotifications();
    };

    fetchData(); // تنفيذ أول مرة بعد انتهاء render

    const interval = setInterval(fetchData, 10000); // polling كل 10 ثواني
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  return (
    <div className="p-4 my-20 w-3/4 md:w-1/2 mx-auto">
      <div className="flex justify-between items-center my-2">
        <p className="mb-2 text-gray-700">
          Unread notifications: {unreadCount}
        </p>
        {unreadCount > 0 && <MarkedAll />}
      </div>
      <div className="space-y-2">
        {notifications.map((noti) => (
          <div
            key={noti._id}
            className={`p-2 border rounded ${
              noti.isRead ? "bg-gray-100" : "bg-white"
            } flex justify-between items-center`}
          >
            <div className="flex items-center gap-2">
              <Image
                src={noti.actor.photo}
                alt={noti.actor.name}
                width={32}
                height={32}
                className="rounded-full"
              />
              <div>
                <p className="text-sm">
                  <strong>{noti.actor.name}</strong>{" "}
                  {noti.type === "like_post"
                    ? "liked your post"
                    : "commented on your post"}
                </p>
                <p className="text-xs text-gray-500">
                  {timeSince(noti.createdAt)}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {!noti.isRead && (
                <button
                  onClick={() => markAsRead(noti._id)}
                  className="text-blue-500 text-xs"
                >
                  Mark as Read
                </button>
              )}
              <button
                onClick={() => deleteNotification(noti._id)}
                className="text-red-500 text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;