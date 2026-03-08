"use client";

import { GetToken } from "@/GetToken/GetMyToken";
import { useEffect, useState } from "react";

export default function NotificationBadge() {
  const [unreadCountt, setUnreadCountt] = useState(0);

  useEffect(() => {
    async function fetchUnreadCount() {
      const token = await GetToken();
      const res = await fetch(
        "https://route-posts.routemisr.com/notifications/unread-count",
        {
          headers: {
            Authorization: `Bearer ${token?.token}`,
          },
        },
      );
      const data = await res.json();
      setUnreadCountt(data?.data?.unreadCount || 0);
    }

    fetchUnreadCount();

    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative inline-block cursor-pointer">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>

      {unreadCountt > 0 && (
        <span className="absolute flex justify-center items-center -top-4 -right-2 bg-red-600 text-white text-xs  px-1 py-1 size-6 rounded-full">
          {unreadCountt}
        </span>
      )}
    </div>
  );
}
