import Image from "next/image";
import { FaRegComment } from "react-icons/fa";
import { PiShareFat } from "react-icons/pi";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { FaThumbsUp } from "react-icons/fa";
import { timeSince } from "@/dateAction";
import PostOptions from "./PostOptions/PostOptions";
import Follow from "./Follow/Follow";
import AddLike from "./Like/AddLike";
import BookmarkButton from "../BookMarked/page";
import { Post } from "@/Schema/AllPostsSchema";

export default async function SinglePost({post}:{post:Post}) {

  const session = await getServerSession(authOptions);

  return (
       <div key={post._id} className="bg-white   my-4 p-3  rounded-xl shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <Image
                      className="w-10 h-10 bg-blue-600 rounded-full"
                      height={40}
                      width={40}
                      src={post.user.photo}
                      alt={`${post.body}`||'post image'}
                      loading="lazy"
                    />
                    <div className=" flex w-full justify-between items-center">
                      <div className=" flex flex-col gap-1">
                        <h3 className="font-semibold">{post.user.name}</h3>
                        <p className="text-gray-500 text-sm mt-2">
                          {timeSince(post.createdAt)}
                        </p>
                      </div>

                      {session?.user._id == post.user._id ? (
                        <PostOptions id={post._id} />
                      ) : (
                        ""
                      )}
                      {session?.user._id !== post.user._id ? (
                        <Follow userId={post.user._id} />
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                  <Link href={`/userPosts/${post?._id}`}>
                    <p className="mb-3 h-fit">
                      {post?.body || post.sharedPost?.body}
                    </p>


                    <Image
  className="w-full h-auto object-cover rounded-lg"
  width={1200}
  height={630}
  src={
    post.image ||
    post.sharedPost?.image ||
    "/default-image.jpg"
  }
  alt={post?.body || "post image"}
  loading="lazy"
/>
                  </Link>

                  <div className=" flex items-center  justify-between">
                    <div>
                      {post.likesCount > 0 ? (
                        <Link href={`/getAllLikes/${post._id}`}>
                          <FaThumbsUp className="text-blue-700 text-xl" />
                        </Link>
                      ) : (
                        ""
                      )}
                    </div>

                    <div className="flex  justify-between text-gray-500 text-xl w-1/2  my-3 p-2">
                      <div className=" flex items-center gap-1">
                        <div>
                          {" "}
                          {post?.sharesCount > 0 ? (
                            <p>{post?.sharesCount}</p>
                          ) : (
                            ""
                          )}
                        </div>

                        <Link href={`/SharePost/${post?._id}`}>
                          <button className="hover:text-blue-600">
                            <PiShareFat />
                          </button>
                        </Link>
                      </div>

                      <div className=" flex items-center gap-1">
                        <div>
                          {" "}
                          {post.commentsCount > 0 ? (
                            <p>{post.commentsCount}</p>
                          ) : (
                            ""
                          )}
                        </div>
                        <Link
                          href={`/PostComments/${post._id}`}
                          className="hover:text-blue-600"
                        >
                          <FaRegComment />
                        </Link>
                      </div>

                      <div className=" flex items-center gap-1">
                        <AddLike
                          postId={post._id}
                          initialLikes={post.likesCount}
                          initialLiked={post.likes.some((like) => like._id === session!.user._id)}                        />
                      </div>

                      <BookmarkButton
                        postId={post?._id}
                        isBookmarked={post?.bookmarked}
                      />
                    </div>
                  </div>

                  {post.topComment != null ? (
                    <div className="flex gap-3 py-3">
                      <Image
                      height={40}
                      width={40}
                      loading='lazy'
                        src={post?.topComment?.commentCreator?.photo}
                        alt={post?.topComment?.commentCreator?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />

                      <div className="flex-1">
                        <div className=" space-y-2 px-4 py-2 rounded w-fit max-w-full">
                          <h4 className="font-semibold my-2 text-sm">
                            {post?.topComment?.commentCreator?.name}
                          </h4>

                          <p className=" text-sm my-3 bg-gray-100 rounded-md p-2">
                            {post?.topComment?.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
  
  );
}
