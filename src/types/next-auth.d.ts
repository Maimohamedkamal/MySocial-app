import NextAuth ,{User} from "next-auth"
import { JWT } from "next-auth/jwt"

console.log(JWT,NextAuth)
declare module "next-auth" {
  interface User{
    user:{
name:string,
email:string,
role:string
    },
    token:string
  }


  interface Session {
       user:{
name:string,
email:string,
role:string,
_id:string
    }
  }
}



declare module "next-auth/jwt" {
  interface JWT extends User {
    idToken?: string
  }
}