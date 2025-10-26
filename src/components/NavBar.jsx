import {NavLink} from "react-router-dom"
import image from "../images/6afbcf39-c43e-44ac-b527-b4385c8648b5.png"
import { FaCartPlus } from "react-icons/fa";

function NavBar(){
    return(
   <div className="flex flex-row h-16 w-full bg-slate-900 text-white shadow-md px-6 items-center justify-between">

  {/* Logo */}
  <NavLink to="/" className="flex items-center text-2xl font-bold tracking-wide hover:text-green-400 transition">
    <span className="text-green-400 mr-2">🧵</span> {/* small thread emoji as logo icon */}
    Urban Thread
  </NavLink>

  {/* Navigation Links */}
  <ul className="flex flex-row gap-6 text-lg font-medium">
    <NavLink to="/">
      <li className="hover:text-green-400 transition cursor-pointer">Home</li>
    </NavLink>
    <NavLink to="/about">
      <li className="hover:text-green-400 transition cursor-pointer">About</li>
    </NavLink>
  </ul>

  {/* Cart Button */}
  <div>
    <NavLink 
      to="/Home"
      className="flex items-center px-4 py-2 bg-green-500 rounded hover:bg-green-600 transition font-semibold text-white"
    >
      <FaCartPlus className="mr-2 text-xl" />
      Cart
    </NavLink>
  </div>

</div>
    )
    
}
export default NavBar;