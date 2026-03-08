


'use client'
import { GetToken } from '@/GetToken/GetMyToken'
import { useState } from 'react'
import { SlLike } from "react-icons/sl"

export default function LikeComment({ postId, commentId, initialLikes, initialLiked }:{ postId:string, commentId:string, initialLikes:number, initialLiked:boolean }) {

  const [likesCount, setLikesCount] = useState(initialLikes)
  const [liked, setLiked] = useState(initialLiked)

  async function handleLike() {
   const usertoken= await GetToken()
    const response = await fetch(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/like`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${usertoken?.token}`
        }
      }
    )

    const payload = await response.json()

    if (payload.success) {
      setLiked(payload.data.liked)
      setLikesCount(payload.data.likesCount)
    }
  }

  return (
    <button 
      onClick={handleLike}
      className={`flex items-center gap-1 ${liked ? "text-blue-600" : "text-gray-500"}`}
    >
      <SlLike />
      {likesCount > 0 && <span>{likesCount}</span>}
    </button>
  )
}
