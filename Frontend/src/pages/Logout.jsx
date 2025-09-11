
export default function Logout({ onBack,setIsLoggedIn }) {
  const handleLogout = async () => {
    const token=localStorage.getItem("authToken");
    if(token){
      await fetch("https://gpt-backend-mitz.onrender.com/api/logout",{
        method:"POST",
        headers:{Authorization:token},
      });
    }
    localStorage.removeItem("authToken");
    localStorage.removeItem("username");
     setIsLoggedIn(false);
    alert("You are logged out!");
    onBack(); // go back after logout
  };

  return (
    <div>
      <h1>Logout</h1>
      <p>Are you sure you want to log out?</p>

      <button onClick={handleLogout}> Yes, Logout</button>
      <br />
      <button onClick={onBack}>⬅ Cancel</button>
    </div>
  );
}