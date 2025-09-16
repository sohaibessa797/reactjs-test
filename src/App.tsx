// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import UserDetail from "./components/Details";
import type { IUserData } from "./interfaces";

function App() {
  const company = "CODELEK";
  const aboutText = "About Us";
  const [status, setStatus] = useState(false);
  const [userData, setUserDate] = useState<IUserData>({
    email: "",
    password: "",
    name:"",
    fullname:"",
  });

  return (
    <>
      <Navbar
        companyName={company}
        aboutName={aboutText}
        status={status}
        setStatus={setStatus}
      />
      <br />
      <br />
      {status ? (
        <UserDetail user={{
          email: userData.email,
          password: userData.password,
          name:userData.name,
          fullname:userData.fullname,
        }}/>
      ) : (
        <Login
          setStatus={setStatus}
          userData={userData}
          setUserDate={setUserDate}
        />
      )}
    </>
  );
}

export default App;
