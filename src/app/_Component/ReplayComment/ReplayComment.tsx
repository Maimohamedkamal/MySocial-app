

"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { GetToken } from "@/GetToken/GetMyToken";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function CreateReplayComment({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);

  const form = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
  });

  const { register, handleSubmit, reset } = form;

  async function handleCreateReplayComment(value: {
    content: string;
    image: string;
  }) {
    const token = await GetToken();
    const formdata = new FormData();
    formdata.append("content", value.content);

    if (value.image && value.image.length > 0) {
      formdata.append("image", value.image[0]);
    }

    const response = await fetch(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
        body: formdata,
      },
    );

    const payload = await response.json();

    if (payload.success==true) {
      toast.success("Replay Added Successfully", {
        position: "top-center",
        autoClose: 1000,
      });
      reset(); 
      setShowForm(false); 
      router.refresh(); 
    }
  
    else if (payload.success==false) {
      toast.error(payload.message, {
        position: "top-center",
        autoClose: 1000,
      });
      setShowForm(false); 
    }
  
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={() => setShowForm(!showForm)}
        className="text-blue-600 text-sm font-medium hover:underline"
      >
        Reply
      </button>

      {showForm && (
        <form
          onSubmit={handleSubmit(handleCreateReplayComment)}
          className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-4 my-2"
        >
          <textarea
            placeholder="Add Reply"
            className="w-full resize-none border-none outline-none text-gray-700"
            rows={2}
            {...register("content")}
          />

          <div className="flex flex-col mx-auto items-center mt-2 border-t pt-3 gap-2">
            <label className="cursor-pointer text-blue-600">
              📷 Add Photo
              <input type="file" {...register("image")} className="hidden" />
            </label>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700"
            >
              Add Reply
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
