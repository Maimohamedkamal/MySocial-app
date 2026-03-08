"use client";
import { GetToken } from "@/GetToken/GetMyToken";
import { redirect } from "next/navigation";

export default function MarkedAll() {
  async function Markedall() {
    const token = await GetToken();
    const response = await fetch(
      "https://route-posts.routemisr.com/notifications/read-all",
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    const payload = await response.json();
    if (payload.success == true) {
      redirect("/notifications");
    }
  }

  return (
    <button
      className="bg-blue-700 text-white p-2 rounded-md cursor-pointer"
      onClick={Markedall}
    >
      Marked All Read
    </button>
  );
}
