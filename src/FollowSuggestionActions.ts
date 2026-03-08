'use server'
import { GetToken } from "./GetToken/GetMyToken";
import { FolloSuggestion } from "./Schema/FollowSuggestionSchema";

export default async function GetFollowSuggestion(limitNum:number) {
  const usertoken = await GetToken();
  const response = await fetch(
    `https://route-posts.routemisr.com/users/suggestions?limit=${limitNum}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${usertoken?.token}`,
      },
    },
  );

  const payload:FolloSuggestion = await response.json();
  const suggestions = payload?.data?.suggestions;
  return suggestions
}