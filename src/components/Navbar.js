import React from "react";
import logo from "../Images/emailSenderlogo.jpeg";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="bg-gray-500 h-24 flex relative items-center">
      <img
        src={logo}
        className="w-24 h-auto p-2"
        alt="this is my site logo   "
      />
      <div className="absolute left-1/2 -translate-x-1/2">
        <ul className="navbar-links flex gap-6 list-none">
          <li className="border shadow-md hover:scale-105">
            <Link className="mx-4 p-4" to={"/"}>
              Email
            </Link>
          </li>
          <li className="border shadow-md hover:scale-105">
            <Link className="mx-4 p-4" to={"/SendWhatsapp"}>
              Whatsapp
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
