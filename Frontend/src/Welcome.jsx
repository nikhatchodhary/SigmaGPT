import {MyContext} from "./MyContext.jsx";
import {useState } from "react";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
function Welcome(){
    const [page,setPage]=useState("chat");//current screen
    if (page === "signin") {
        return (
          <SignIn
            onBack={() => {
              setPage("chat");
               setIsLoggedIn(true); // after login
            }}
          />
        );
    }
     if (page === "signup") {
        return (
          <SignUp
            onBack={() => {
              setPage("signin"); // after signup, redirect to signin
            }}
          />
        );
      }
  return (
    <div>
      <h1>Welcome</h1>
      <button onClick={() => setPage("signin")}>Sign In</button>
      <button onClick={() => setPage("signup")}>Sign Up</button>
    </div>
  );
}
export default Welcome;