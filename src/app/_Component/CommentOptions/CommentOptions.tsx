"use client";
import { GetToken } from "@/GetToken/GetMyToken";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";

export default function CommentOptions({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleDelete(postId: string, commentId: string) {
    console.log(postId, commentId);
    const usertoken = await GetToken();

    const response = await fetch(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${usertoken?.token}`,
        },
      },
    );
    const payload = await response.json();
    if (payload.success == true) {
      toast.success(payload.message, {
        position: "top-center",
        autoClose: 1000,
      });
      router.refresh();
    } else if (payload.success == false) {
      toast.error(payload.message, { position: "top-center", autoClose: 1000 });
    }
  }

  return (
    <div className="">
      <div className="flex justify-between items-start">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full text-2xl text-gray-500 cursor-pointer"
          >
            ⋯
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
              <ul className="py-2 text-sm text-gray-700">
                <Link
                  href={`/UpdateComment/${postId},${commentId}`}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition"
                >
                  ✏️ Update Comment
                </Link>

                <li
                  onClick={() => handleDelete(postId, commentId)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600 transition"
                >
                  🗑️ Delete Comment
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
