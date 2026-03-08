'use client'

import { GetToken } from '@/GetToken/GetMyToken'
import  { useState } from 'react'
import { SlLike } from 'react-icons/sl'

interface AddLikeProps {
  postId: string
  initialLikes: number
  initialLiked: boolean
}

export default function AddLike({ 
  postId, 
  initialLikes, 
  initialLiked 
}: AddLikeProps) {

  const [isLiked, setIsLiked] = useState(initialLiked)
  const [likesCount, setLikesCount] = useState(initialLikes)

  async  function addLike() {

    // Optimistic Update
    if (isLiked) {
      setLikesCount(prev => prev - 1)
      setIsLiked(false)
    } else {
      setLikesCount(prev => prev + 1)
      setIsLiked(true)
    }

    const usertoken = await GetToken()

   const respons= await fetch(`https://route-posts.routemisr.com/posts/${postId}/like`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${usertoken?.token}`
      }
    })
    const payload= await respons.json()
    console.log(payload)
  }

  return (
    <div className="flex items-center gap-2">
        {likesCount>0? <span>{likesCount}</span>:""}

      <button
        onClick={addLike}
        className={`${isLiked ? "text-blue-600" : "text-gray-600"} hover:text-blue-600`}
      >
        <SlLike />
      </button>
    </div>
  )
}