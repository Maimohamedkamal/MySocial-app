"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function SettingOptions() {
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
            <div className="absolute right-0 top-6 mt-2   bg-white border border-gray-200 rounded-xl shadow-xl z-50">
              <ul className="py-3 space-y-4 w-50 text-sm text-gray-700">
                <li>
                  <Link
                    href={`/changepassword`}
                    className="px-4 py-2 my-5 rounded-md hover:bg-blue-200 transition"
                  >
                    Change Password
                  </Link>
                </li>

                <li>
                  <Link
                    href={"/bookmarks"}
                    className="px-4 py-2  cursor-pointer rounded-md hover:bg-blue-200 transition"
                  >
                    Booked Marked
                  </Link>
                </li>

                <li>
                  <Link
                    href="/uploadPhoto"
                    className="my-10 w-full  p-2 rounded-md hover:bg-blue-200 transition"
                  >
                    Edit Profile
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
