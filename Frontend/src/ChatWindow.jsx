import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import {MyContext} from "./MyContext.jsx";
import { useContext,useState,useEffect } from "react";
import Settings from "./pages/Settings";
import Upgrade from "./pages/Upgrade";
import Logout from "./pages/Logout";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import {ScaleLoader } from "react-spinners";
function ChatWindow(){
    const {username,setUsername,reply,setReply,currThreadId,prevChats,setPrevChats,setNewChat,isLoggedIn,setIsLoggedIn,theme}=useContext(MyContext);
    const [prompt,setPrompt]=useState("");
    const [isOpen,setIsOpen]=useState(false);
    const [loading,setLoading]=useState(false);
    const [page,setPage]=useState("chat");//current screen
    const getReply= async ()=>{
        setLoading(true);
        setNewChat(false);
        console.log("message",prompt ,"threadid", currThreadId);

        const options={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                message:prompt,
                threadId:currThreadId
            })
        }
        try{
          const response= await fetch("https://gpt-backend-mitz.onrender.com/api/chat",options);
          const res=await response.json();
          console.log(res);
          setReply(res.reply);
        }catch(err){
            console.log(err);
        }
        setLoading(false);
    }
    //Append new chat to prevChats
    useEffect(()=>{
        if(prompt && reply){
            setPrevChats(prevChats=>(
                [...prevChats,{
                    role:"user",
                    content:prompt
                },{
                    role:"assistant",
                    content:reply
                }]
            ))
        }
        setPrompt("");
    },[reply]);

    useEffect(()=>{
        const token=localStorage.getItem("authToken");
        if(token){
            setIsLoggedIn(true);
        }else{
            setIsLoggedIn(false);
        }
    },[]);

    useEffect(()=>{
      const storedUser=localStorage.getItem("username");
      if(storedUser){
        setUsername(storedUser);
      }
    },[])
     //  If not logged in, show SignIn / SignUp first
  //  Show login/signup if not logged in
if (!isLoggedIn) {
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

  // default → show welcome buttons
  return (
    <div>
      <h1>Welcome</h1>
      <button onClick={() => setPage("signin")}>Sign In</button>
      <button onClick={() => setPage("signup")}>Sign Up</button>
    </div>
  );
}

    const handleProfileClick=()=>{
        setIsOpen(!isOpen);
    }

     return(
        <>
        <div className="chatWindow">
           <div className="navbar">
                <span>SigmaGPT  <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv"onClick={handleProfileClick}>
                  <span ><i className="fa-solid fa-user"></i></span> 
                  <div>{username}</div>
                </div>
           </div>
           {
            isOpen && 
            <div>
                {page==="chat"&&(
                    <div>
                        <h1>Chat Window</h1>
            <div className="dropDown">
                <div className="dropDownItem" onClick={()=>setPage("settings")}><i className="fa-solid fa-gear"></i>Settings</div>
                <div className="dropDownItem"onClick={()=>setPage("upgrade")}><i className="fa-solid fa-cloud-arrow-up"></i>Upgrade plan</div>
                <div className="dropDownItem"onClick={()=>setPage("logout")}><i className="fa-solid fa-arrow-right-from-bracket"></i>Log out</div>
            </div>
            </div>
            )}
             {/* Show other pages */}
                {page === "settings" && <Settings onBack={() => setPage("chat")} />}
                {page === "upgrade" && <Upgrade onBack={() => setPage("chat")} />}
                {page === "logout" && <Logout onBack={() => setPage("chat")} setIsLoggedIn={setIsLoggedIn}/>}
             </div>
           }
           <Chat></Chat>
           <ScaleLoader color={theme==="light"?"#000000":"#ffffff"} loading={loading}></ScaleLoader>
           <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask anything" 
                    value={prompt}
                    onChange={(e)=>setPrompt(e.target.value)}
                        onKeyDown={(e)=>e.key==='Enter'?getReply():''}
                    ></input>
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                 <p className="info">SigmaGPT can make mistakes.check important info.See Cookie Prefences.</p>
           </div>
        </div>
        </>
    )
}
export default ChatWindow;