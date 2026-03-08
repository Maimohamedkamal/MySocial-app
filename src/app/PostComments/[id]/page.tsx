import CommentOptions from "@/app/_Component/CommentOptions/CommentOptions";
import CreateComment from "@/app/_Component/CreateComment/CreateComment";
import { GetToken } from "@/GetToken/GetMyToken";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import LikeComment from "@/app/_Component/LikeComment/LikeComment";
import CreateReplayComment from "@/app/_Component/ReplayComment/ReplayComment";
import GetCommentReplay from "@/app/_Component/GetCommentReplay/GetCommentReplay";
import Image from "next/image";
import { Comment, PostCommentss } from "@/Schema/PostCommentsSchema";

export default async function PostComments( {params}:{params:Promise<{id:string}>}) {
  const { id } = await  params;
  const usertoken = await GetToken();
  const session = await getServerSession(authOptions);
  const response = await fetch(
    `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload:PostCommentss = await response.json();
  const comments = payload?.data?.comments;

  return (
    <div className="w-full my-20 mx-auto ">
      {comments?.length > 0
        ? comments?.map((comment:Comment) => {
            return (
              <div
                key={comment._id}
                className="flex p-2  bg-gray-100 rounded-md my-5 w-1/2 mx-auto gap-1 "
              >
                <div className="flex-1">
                  <div className=" space-y-1  rounded ">
                    <div className="   flex justify-between items-center">
                      <div className=" flex items-center gap-2">

                        <Image
                        width={40}
                        height={40}
                          src={comment?.commentCreator?.photo}
                          alt={comment?.commentCreator?.name}
                          className="w-10 h-10 rounded-full object-cover"
                             loading="eager"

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

                    <div className=" flex justify-between items-center">
                      <div className="flex flex-col gap-1">
                        <p className=" text-sm w-fit my-3 bg-gray-200 rounded-md p-2">
                          {" "}
                          {comment?.content}
                        </p>
                        <Image
                          height={100}
                          width={100}
                          src={comment?.image ? comment.image : '/default-image.png'}
                          alt={comment?.content}
                          loading="lazy"
                        />
                      </div>
                      <div className=" flex gap-2 items-center">
                        <div className="  my-1 p-3 flex  items-center">
                          <LikeComment
                            postId={comment.post}
                            commentId={comment._id}
                            initialLikes={comment.likes.length}
                            initialLiked={comment.likes.includes(
                              session!.user._id!,
                            )}
                          />
                        </div>

                        <CreateReplayComment
                          postId={comment.post}
                          commentId={comment._id}
                        />
                      </div>
                    </div>
                    <div className="w-full">
                      {" "}
                      <GetCommentReplay
                        Name={comment?.commentCreator?.name}
                        postId={comment.post}
                        commentId={comment._id}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        : ""}

      <CreateComment postid={id} />
    </div>
  );
}
