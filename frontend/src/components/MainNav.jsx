// rafce
// rfce
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useEcomStore from "../store/ecom-store";
import { ChevronDown } from "lucide-react";

function MainNav() {
  // Javascript
  const carts = useEcomStore((s) => s.carts);
  const user = useEcomStore((s) => s.user);
  const logout = useEcomStore((s) => s.logout);

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const isStaff = user && ["admin", "owner"].includes(user.role);

  
  return (
    <nav className="bg-red-500 shadow-md">
      <div className="mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-6">
            <Link to={"/"} className="text-2xl font-bold">
              <div className="flex items-center gap-2 top-0 bg-gradient-to-r from-purple-600 to-green-500 bg-clip-text text-transparent">
                MyShopDev</div>
            </Link>

            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-400 px-3 py-2 rounded-md text-sm font-medium"
                  : "hover:bg-blue-300 px-3 py-2 rounded-md text-sm font-medium "
              }
              to={"/"}
            >
              Home
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "bg-yellow-300 px-3 py-2 rounded-md text-sm font-medium"
                  : "hover:bg-yellow-200 px-3 py-2 rounded-md text-sm font-medium "
              }
              to={"/shop"}
            >
              Shop
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "bg-green-400 px-3 py-2 rounded-md text-sm font-medium"
                  : "hover:bg-green-200 px-3 py-2 rounded-md text-sm font-medium"
              }
              to={"/cart"}
            >
              <span className="relative inline-flex items-center gap-2">
                Cart
                {carts.length > 0 && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                    {carts.length}
                  </span>
                )}
              </span>
            </NavLink>
          </div>


          {
            user 
            ?  <div className="relative flex items-center gap-4">
            <button
              onClick={toggleDropdown}
              className="flex items-center gap-2 hover:bg-gray-200
              px-2 py-3 rounded-md"
            >
              <img
                className="w-8 h-8"
                src="https://cdn.iconscout.com/icon/free/png-512/free-avatar-icon-download-in-svg-png-gif-file-formats--user-professor-avatars-flat-icons-pack-people-456317.png?f=webp&w=256"
              />

              <ChevronDown />
            </button>

            {isOpen && (
              <div className="absolute right-0 top-16 z-50 min-w-56 rounded-2xl bg-white p-2 shadow-md border">
                <Link
                  to={"/user/profile"}
                  className="block rounded-xl px-4 py-2 hover:bg-gray-200"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
                <Link
                  to={"/user/coupons"}
                  className="block rounded-xl px-4 py-2 hover:bg-gray-200"
                  onClick={() => setIsOpen(false)}
                >
                  Coupons
                </Link>
                <Link
                  to={"/user/history"}
                  className="block rounded-xl px-4 py-2 hover:bg-gray-200"
                  onClick={() => setIsOpen(false)}
                >
                  History
                </Link>
                <Link
                  to={"/user/products"}
                  className="block rounded-xl px-4 py-2 hover:bg-gray-200"
                  onClick={() => setIsOpen(false)}
                >
                  My Products
                </Link>
                {isStaff && (
                  <Link
                    to={"/admin"}
                    className="block rounded-xl px-4 py-2 hover:bg-gray-200"
                    onClick={() => setIsOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <button 
                  onClick={()=>logout()}
                  className="block w-full rounded-xl px-4 py-2 text-left hover:bg-gray-200">
                  Logout
                </button>
              </div>
            )}
          </div>
            :  <div className="flex items-center gap-4">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "bg-gray-200 px-3 py-2 rounded-md text-sm font-medium"
                  : "hover:bg-slate-200 px-3 py-2 rounded-md text-sm font-medium "
              }
              to={"/register"}
            >
              Register
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "bg-gray-200 px-3 py-2 rounded-md text-sm font-medium"
                  : "hover:bg-slate-200 px-3 py-2 rounded-md text-sm font-medium "
              }
              to={"/login"}
            >
              Login
            </NavLink>
          </div>
          }
         

         





        </div>
      </div>
    </nav>
  );
}

export default MainNav;
