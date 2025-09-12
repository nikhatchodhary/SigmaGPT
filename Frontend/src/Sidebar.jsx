import "./Sidebar.css";
import {useContext,useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import {v1 as uuidv1} from "uuid";
import blacklogo from './assets/blacklogo.png';
function Sidebar(){
    const {allThreads,setAllThreads,currThreadId,setNewChat,setPrompt,setReply,setcurrThreadId,setPrevChats}=useContext(MyContext);
    const getAllThreads=async ()=>{
        try{
           const response=await fetch("https://gpt-backend-mitz.onrender.com/api/thread");
           const res=await response.json();
           const filteredData=res.map(thread=>({threadId:thread.threadId,title:thread.title}));
           console.log(filteredData);
           setAllThreads(filteredData);
        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=>{
        getAllThreads();
    },[])

    const createNewChat=()=>{
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setcurrThreadId(uuidv1());
        setPrevChats([]);
    }

        const changeThread=async(newthreadId)=>{
            setcurrThreadId(newthreadId);
            try{
              const response= await fetch(`https://gpt-backend-mitz.onrender.com/api/thread/${newthreadId}`);
            const res=await response.json();
              console.log(res);
              setPrevChats(res);
              setNewChat(false);
            }catch(err){
                console.log(err);
            }
        }

        const deleteThread=async (threadId)=>{
            try{
                 const response= await fetch(`https://gpt-backend-mitz.onrender.com/api/thread/${threadId}`,{method:"DELETE"});
                 const res =await response.json();
                 console.log(res);
                 //updated threads re-render
                 setAllThreads(prev=>prev.filter(thread=>thread.threadId!==threadId));
                 if(threadId===currThreadId){
                    createNewChat();
                 }
            }catch(err){
                console.log(err);
            }
        }

    return(
        <>
        <div className="sidebar">
            {/* new chat button */}
            <button onClick={createNewChat}>
                <img src={blacklogo} alt="gpt logo" className="logo"></img>
                <i className="fa-solid fa-pen-to-square" id="icon"></i>
            </button>
            {/* history */}
            <ul className="history">
                {
                    allThreads?.map((thread,idx)=>(
                        <li key={idx} onClick={(e)=>changeThread(thread.threadId)}className={thread.threadId===currThreadId?"highlighted":""}>{thread.title}
                        <i className="fa-solid fa-trash" onClick={(e)=>{e.stopPropagation();//stop event bubbling
                        deleteThread(thread.threadId);

                        }}></i></li>
                    ))
                }
            </ul>
            {/* sign */}
            <div className="sign">
                <p>By Nikhat &hearts;</p>
            </div>
        </div>
        </>
)
}
export default Sidebar;