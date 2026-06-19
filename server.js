import express from "express"
import { config } from "dotenv"
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import morgan from "morgan";
config();



const app = express()
app.use(morgan("dev"))


// testing Server is Runing     
app.get("/",(req,res)=>
{
    console.log("Hello ")
    
})


app.use(passport.initialize());

// Configure Passport to use Google OAuth 2.0 strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback',
},
   ( _, __ ,profile,done)=>{
    return done(null,profile)
   }
))


app.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

app.get("/auth/google/callback",
   passport.authenticate("google",{session:false,failureRedirect:"/"}),
   (req,res)=>{
        console.log(req.user)
        console.log("Google Authnectication Succesfully")
   }

)


app.listen(3000,()=>{
    console.log("Server is running on 3000")
})