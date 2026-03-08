

"use client";

import { useForm } from "react-hook-form";
import { GetToken } from "@/GetToken/GetMyToken";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function UpdateComment({ postId, commentId }: { postId: string, commentId: string }) {
  const router = useRouter()

  interface Values {
    content: string,
    image: string
  }

  const form = useForm<Values>({
    defaultValues: {
      content: "",
      image: ""
    }
  })

  const { register, handleSubmit } = form

  async function handleUpdateComment(value: Values, postId: string, commentId: string) {
    const token = await GetToken()
    const formdata = new FormData()
    formdata.append('content', value.content)

    if (value.image && value.image.length > 0) {
      formdata.append('image', value.image[0])
    }

    const response = await fetch(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token?.token}` }, 
      body: formdata
    })

    const payload = await response.json()

    if (payload?.success==true) {
      toast.success('Comment Updated Successfully', { position: "top-center", autoClose: 1000 });
      router.refresh()
    }
    else if (payload?.success==false) {
      toast.error(payload?.message, { position: "top-center", autoClose: 1000 });
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit((value) => handleUpdateComment(value, postId, commentId))} className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-4 my-20">
      <div className="flex items-center gap-3">
        <textarea
          placeholder="Add Comment"
          className="w-full resize-none border-none outline-none text-gray-700"
          rows={2}
          {...register('content')}
        />
      </div>

      <div className="flex w-1/2 justify-between items-center mt-2 border-t pt-1">
        <label className="cursor-pointer text-blue-600 font-sm">
          📷 Add Photo
          <input type="file" {...register('image')} />
        </label>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700"
        >
          UpdateComment
        </button>
      </div>
    </form>
  )
}



