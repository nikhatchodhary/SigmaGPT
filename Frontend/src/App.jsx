
import './App.css';
import Sidebar from './Sidebar';
import ChatWindow from './ChatWindow';
import {MyContext} from './MyContext';
import { useEffect, useState } from 'react';
import {v1 as uuidv1} from "uuid";
import SignIn from './pages/SignIn';
import Welcome from './Welcome';
function App() {
  const [username,setUsername]=useState(localStorage.getItem("username")||"");
  const [isLoggedIn,setIsLoggedIn]=useState(!!localStorage.getItem("authToken"));
  const [prompt,setPrompt]=useState("");
  const [reply,setReply]=useState(null);
   const [allThreads,setAllThreads]=useState([]);
  const [currThreadId,setcurrThreadId]=useState(uuidv1());
  const [prevChats,setPrevChats]=useState([]);//stores all chatts of curr threads
  const [newChat,setNewChat]=useState(true);
  const [theme,setTheme]=useState(localStorage.getItem("theme")||"dark");
  useEffect(()=>{
    localStorage.setItem("theme",theme);
  },[theme]);
  return (
   
    <MyContext.Provider value={{prompt,setPrompt,reply,setReply,currThreadId,
    setcurrThreadId,newChat,setNewChat,prevChats,setPrevChats,allThreads,
    setAllThreads,username,setUsername,isLoggedIn,setIsLoggedIn,theme,setTheme}}>
      <div className={`app ${theme}`}>  
        <Sidebar/>
        {isLoggedIn?<ChatWindow/>:<Welcome/> }
      </div>
        </MyContext.Provider> 
    
  )
}

export default App
