// import {NextAuthOptions}from 'next-auth'
// import Credentials from 'next-auth/providers/credentials'
// import {jwtDecode} from'jwt-decode'

//  export const authoptions:NextAuthOptions={
//   pages:{
//     signIn:'/login'
//   },
// providers:[
// Credentials({
// name:'Credentials',
// credentials:{email:{},password:{}},
// authorize: async(credentials)=>{

//   const response= await fetch(`${process.env.API}/users/signin`,{
//     method:'POST',
//     body:JSON.stringify({email:credentials?.email,password:credentials?.password}),
//     headers:{'Content-Type':'application/json'}
//    })
//    const  payload=await response.json()
//    console.log(payload)
//    if(payload.message=='success'){
// const  decoded:{id:string} = jwtDecode(payload.token);
// console.log('decode infoooo',decoded)
//     return {
//       id:decoded.id,
//       user:payload.user,
//       token:payload.token
//     }
//    }else{
// throw new Error('invalid email or password')
//    }

// }


// })


    
// ],
//  callbacks:{
//    async jwt({ token, user }) {
//     if(user){
//       console.log(user)
//       token.user=user.user
//       token.token=user.token
//     }
//       return token
//     },
//       async session({ session, token }) {
// session.user=token.user

//       return session
//     },

//  }

// }


// /lib/authOptions.ts
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login", // صفحة تسجيل الدخول
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        try {
          const response = await fetch(`${process.env.API}/users/signin`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
          });

          const payload = await response.json();
          console.log("Login payload:", payload);

          // تأكد أن الـ API رجع نجاح
          if (payload.success && payload.data?.token) {
            const decoded: { id: string } = jwtDecode(payload.data.token);

            return {
              id: decoded.id,
              user: payload.data.user,
              token: payload.data.token,
            };
          }

          // لو فشل تسجيل الدخول
          return null;
        } catch (error) {
          console.error(error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user.user;
        token.token = user.token;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
};
