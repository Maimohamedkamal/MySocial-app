"use client";
import { GetToken } from "@/GetToken/GetMyToken";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function SharePost() {
  const { id } = useParams();

  const router = useRouter();

  interface Value {
    body: string;
  }
  const form = useForm<Value>({
    defaultValues: {
      body: "",
    },
  });

  const { handleSubmit, register } = form;

  async function handleShare(value: Value) {
    const usertoken = await GetToken();
    const response = await fetch(
      `https://route-posts.routemisr.com/posts/${id}/share`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${usertoken?.token}`,
        },
        body: JSON.stringify(value),
      },
    );
    const payload = await response.json();
    console.log(payload);
    if (payload.success == true) {
      toast.success(payload.message, {
        position: "top-center",
        autoClose: 1000,
      });
      router.push("/profile");
      form.reset()
    } else if (payload.success == false) {
      toast.error(payload.message, {
        position: "top-center",
        autoClose: 1000,
      });
      router.push("/profile");
    }
  }

  return (
    <form
      className="flex flex-col gap-3 my-40 w-1/2 mx-auto p-5 bg-gray-100"
      onSubmit={handleSubmit(handleShare)}
    >
      <input
        className="border border-blue-700 p-3 rounded-md"
        type="text"
        {...register("body")}
      />
      <button
        type="submit"
        className="bg-blue-600 w-1/2 p-2 mx-auto text-white rounded-md"
      >
        Share Post
      </button>
    </form>
  );
}
