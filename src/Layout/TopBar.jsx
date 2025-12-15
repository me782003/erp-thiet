import { Bell, User, UserCircle, LogOut, Menu } from "lucide-react";
import React from "react";
import { Dropdown, Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function TopBar({ currentPage, currentUser, onToggleSidebar, onToggleCollapse }) {
  const navigate = useNavigate();
  const { clearUser } = useUser();

  const handleLogout = () => {
    clearUser();
    navigate("/");
  };

  const handleProfileClick = () => {
    navigate("/profile");
  };


 

  return (
    <header
      className="bg-white z-50 flex items-center justify-between border-b-2 px-4 lg:px-6 py-4"
      style={{
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1555)",
      }}
    >
      <div className="flex  gap-2">
        <button
          className=" !border !border-[#0996D4]  !rounded-[16px] !px-[16px] hover:bg-[#0996D4] hover:!text-white  ms-2"
          data-widget="pushmenu"
          onClick={onToggleCollapse}
        >
          <svg
            className="svg-inline--fa fa-bars w-5 h-w-5"
            aria-hidden="true"
            focusable="false"
            data-prefix="fas"
            data-icon="bars"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
          >
            <path
              fill="currentColor"
              d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 
         448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 
         96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 
         448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 
         256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 
         384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 
         448z"
            />
          </svg>
        </button>

        <button
            onClick={()=>navigate("/student")}
          type="reset"
          className="btn bg-secondary group"
          style={{ padding: 0 }}
        >
          <div  className="nav-link !p-4 !px-5 ">
            <svg
              className="svg-inline--fa fa-house-user w-7 h-w-7 text-gray-500 group-hover:scale-125 transition duration-500"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="house-user"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 576 512"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M575.8 255.5C575.8 273.5 560.8 287.6 543.8 287.6H511.8L512.5 447.7C512.6 483.2 483.9 512 448.5 512H128.1C92.75 512 64.09 483.3 64.09 448V287.6H32.05C14.02 287.6 0 273.5 0 255.5C0 246.5 3.004 238.5 10.01 231.5L266.4 8.016C273.4 1.002 281.4 0 288.4 0C295.4 0 303.4 2.004 309.5 7.014L564.8 231.5C572.8 238.5 576.9 246.5 575.8 255.5H575.8zM288 160C252.7 160 224 188.7 224 224C224 259.3 252.7 288 288 288C323.3 288 352 259.3 352 224C352 188.7 323.3 160 288 160zM256 320C211.8 320 176 355.8 176 400C176 408.8 183.2 416 192 416H384C392.8 416 400 408.8 400 400C400 355.8 364.2 320 320 320H256z"
              />
            </svg>
            {/* <i class="fa-solid fa-house-user"></i> Font Awesome fontawesome.com */}
          </div>
        </button>
      </div>

      <div className="flex ">
        <button
          onClick={()=> window.open("https://www.microsoft.com/en-us/microsoft-teams/log-in" , "_blank")}
          type="button"
          className="btn bg-secondary ms-2 overflow-hidden hover:!bg-black"
          style={{ padding: 0 }}
          href="https://www.microsoft.com/en-us/microsoft-teams/log-in"
          target="_blank"
          rel="noreferrer"
          title="microsoft"
        >
          <img
            src="https://erp.thiet.edu.eg/public/microsoft-teams.png"
            width="30"
            title="microsoft-teams"
            alt="microsoft-teams"
          />
        </button>

        <button
                    onClick={()=> window.open("https://www.microsoft.com/en-us/microsoft-teams/log-in" , "_blank")}

          type="button"
          className="btn  ms-2 overflow-hidden hover:!bg-black bg-secondary"
          style={{ padding: 0 }}
          href="https://chat.openai.com/auth/login"
          target="_blank"
          rel="noreferrer"
          title="chatGpt"
        >
          <img
            src="https://erp.thiet.edu.eg/public/chat.jpg"
            width="30"
            title="chatGpt"
            alt="chatGpt"
          />
        </button>
        <button
          type="reset"
          className="btn bg-secondary px-4"
          style={{ padding: 0 }}
        >
          
          <div
          onClick={handleLogout}
            className="nav-link !flex items-center justify-center !text-[#64748B]"
            
          >
            <div className="w-8 flex items-center justify-center h-w-8 ">
              <svg
                className="svg-inline--fa fa-right-from-bracket ml-2"
                aria-hidden="true"
                focusable="false"
                data-prefix="fas"
                data-icon="right-from-bracket"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M96 480h64C177.7 480 192 465.7 192 448S177.7 416 160 416H96c-17.67 0-32-14.33-32-32V128c0-17.67 14.33-32 32-32h64C177.7 96 192 81.67 192 64S177.7 32 160 32H96C42.98 32 0 74.98 0 128v256C0 437 42.98 480 96 480zM504.8 238.5l-144.1-136c-6.975-6.578-17.2-8.375-26-4.594c-8.803 3.797-14.51 12.47-14.51 22.05l-.0918 72l-128-.001c-17.69 0-32.02 14.33-32.02 32v64c0 17.67 14.34 32 32.02 32l128 .001l.0918 71.1c0 9.578 5.707 18.25 14.51 22.05c8.803 3.781 19.03 1.984 26-4.594l144.1-136C514.4 264.4 514.4 247.6 504.8 238.5z"
                />
              </svg>
            </div>
            {/* <i class="fas fa-sign-out-alt ml-2"></i> Font Awesome fontawesome.com */}
            خروج
          </div>
        </button>
      </div>
    </header>
  );
}
