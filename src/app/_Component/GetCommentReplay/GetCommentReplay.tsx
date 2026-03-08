import { authOptions } from "@/auth";
import { GetToken } from "@/GetToken/GetMyToken";
import { getServerSession } from "next-auth";

import CommentOptions from "../CommentOptions/CommentOptions";
import LikeComment from "../LikeComment/LikeComment";
import CreateReplayComment from "../ReplayComment/ReplayComment";
import Image from "next/image";
import { Replays } from "@/Schema/CommentReplayes";

export default async function GetCommentReplay({
  Name,
  postId,
  commentId,
}: {
  Name: string;
  postId: string;
  commentId: string;
}) {
  const session = await getServerSession(authOptions);
  const usertoken = await GetToken();
  const response = await fetch(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );
  const payload:Replays = await response.json();
  console.log(payload);

  const replays = payload?.data?.replies;

  return (
    <div>
      {replays?.map((comment) => {
        return (
          <div
            key={comment._id}
            className="flex w-full p-2 bg-gray-100 rounded-md my-5  mx-auto gap-1 "
          >
            <div className="flex-1">
              <div className=" space-y-1  rounded ">
                <div className="   flex justify-between items-center">
                  <div className=" flex items-center gap-2">
                    <Image
                    width={40}
                    height={40}
                    loading="eager"
                      src={comment?.commentCreator?.photo}
                      alt={comment?.commentCreator?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <h4 className="font-semibold my-2 text-sm">
                      {comment?.commentCreator?.name}
                    </h4>
                  </div>
                  {comment.commentCreator._id == session?.user?._id ? (
                    <CommentOptions
                      postId={comment.post}
                      commentId={comment._id}
                    />
                  ) : (
                    ""
                  )}
                </div>

                <p className=" text-[12px]">Replay To {Name}</p>

                <div className=" flex justify-between items-center">
                  <div className="flex flex-col gap-1">
                    <p className=" text-sm w-fit my-2 bg-gray-200 rounded-md p-2">
                     
                      {comment?.content}
                    </p>
                    {comment.image !==null? <Image
                      height={100}
                      width={100}
                      src={comment?.image}
                      alt={comment?.content}
                    />:"default-image.jpg"}
                   
                  </div>
                  <div className=" flex gap-2 items-center">
                    <div className="  my-1 p-3 flex  items-center">
                      <LikeComment
                        postId={comment.post}
                        commentId={comment._id}
                        initialLikes={comment.likesCount}
                       initialLiked={comment.likes.some((like) => like._id === session!.user._id)}
                      />
                    </div>

                    <CreateReplayComment
                      postId={comment.post}
                      commentId={comment.parentComment}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
