"use client";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useState, useEffect } from "react";
import { GetToken } from "@/GetToken/GetMyToken";

export default function BookmarkButton({ postId, isBookmarked }:{ postId:string, isBookmarked:boolean }) {
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  useEffect(() => {
    setBookmarked(isBookmarked);
  }, [isBookmarked]);

  async function BookMarked() {
    const token = await GetToken();

    try {
      const res = await fetch(
        `https://route-posts.routemisr.com/posts/${postId}/bookmark`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token?.token}`,
          },
        }
      );

      const data = await res.json();
console.log(data)
      if (data.success) {
        setBookmarked(data.data.bookmarked);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <button onClick={BookMarked} className="text-xl">
      {bookmarked ? (
        <FaBookmark className="text-yellow-400 transition" />
      ) : (
        <FaRegBookmark className="transition" />
      )}
    </button>
  );
}