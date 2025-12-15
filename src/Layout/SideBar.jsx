import {
  User,
  Package,
  Truck,
  Store,
  Camera,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  UserCircle,
  X,
  ChevronLeft,
  BookOpen,
  FileText,
  GraduationCap,
  Palette,
  Users,
} from "lucide-react";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useUser } from "../context/UserContext";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = ({
  currentPage,
  setCurrentPage,
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
  isHovered,
  onHover,
  onLeave,
}) => {
  const { currentUser, setUser, clearUser, isLoggedIn, hasRole } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const menuItems = {
    superadmin: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: BarChart3,
        path: "/super-admin-dashboard",
      },
      {
        id: "shipments",
        label: "Shipments",
        icon: Package,
        path: "/shipments",
      },
      { id: "users", label: "Users", icon: User, path: "/users" },
      { id: "branches", label: "Branches", icon: Store, path: "/branches" },
      { id: "reports", label: "Reports", icon: BarChart3, path: "/reports" },
      { id: "profile", label: "Profile", icon: UserCircle, path: "/profile" },
    ],
    factory: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: BarChart3,
        path: "/factory",
      },
      {
        id: "shipments",
        label: "Shipments",
        icon: Package,
        path: "/shipments",
      },
      { id: "profile", label: "Profile", icon: UserCircle, path: "/profile" },
    ],
    driver: [
      {
        id: "My Shipments",
        label: "My Shipments",
        icon: BarChart3,
        path: "/driver-dashboard",
      },
      // {
      //   id: "driverShipments",
      //   label: "My Shipments",
      //   icon: Truck,
      //   path: "/driver-shipments",
      // },
      { id: "profile", label: "Profile", icon: UserCircle, path: "/profile" },
    ],
    branch: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: BarChart3,
        path: "/branch-dashboard",
      },
      // {
      //   id: "incoming",
      //   label: "Incoming Shipments",
      //   icon: Package,
      //   path: "/incoming-shipments",
      // },
      { id: "profile", label: "Profile", icon: UserCircle, path: "/profile" },
    ],
  };

  const handleNavigation = (path) => {
    navigate(path);
    onClose(); // Close sidebar on mobile after navigation
  };

  return (
    <SecSidebar
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      isHovered={isHovered}
      onHover={onHover}
      onLeave={onLeave}
    />

    // <div className={`
    //   fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl border-r-2 border-orange-500 border-dashed border-l h-full
    //   transform transition-transform duration-300 ease-in-out
    //   ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    // `}>
    //   <div className="p-6 border-b border-gray-200">
    //     <div className="flex items-center justify-between">
    //       <div className="flex items-center">
    //         <div className="bg-orange-100 p-2 rounded-lg !ml-3">
    //           <Package className="w-6 h-6 text-orange-600" />
    //         </div>
    //         <div>
    //           <h1 className="font-bold text-gray-900">Bakery Tracking</h1>
    //           <p className="text-sm text-gray-600">{currentUser?.name}</p>
    //         </div>
    //       </div>
    //       {/* Close button for mobile */}
    //       <button
    //         onClick={onClose}
    //         className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
    //       >
    //         <X className="w-5 h-5 text-gray-600" />
    //       </button>
    //     </div>
    //   </div>

    //   <nav className="p-4">
    //     <ul className="space-y-2">
    //       {menuItems[currentUser?.role]?.map((item) => {
    //         const Icon = item.icon;
    //         return (
    //           <li key={item.path}>
    //             <button
    //               onClick={() => handleNavigation(item.path)}
    //               className={`w-full flex items-center px-3 py-2 rounded-lg text-right transition-colors ${
    //                 location.pathname === item.path
    //                   ? "bg-orange-100 text-orange-700"
    //                   : "text-gray-700 hover:bg-gray-100"
    //               }`}
    //             >
    //               <Icon className="w-5 h-5 mr-3" />
    //               {item.label}
    //             </button>
    //           </li>
    //         );
    //       })}
    //     </ul>
    //   </nav>

    //   <div className="absolute bottom-4 left-4 right-4">
    //     <button
    //       onClick={() => clearUser()}
    //       className=" w-full flex items-center px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
    //     >
    //       <LogOut className="w-5 h-5 ml-3" />
    //       Logout
    //     </button>
    //   </div>
    // </div>
  );
};

export default Sidebar;

const SecSidebar = ({
  isCollapsed,
  onToggleCollapse,
  isHovered,
  onHover,
  onLeave,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    preparations: false,
    services: false,
  });

  const navigate = useNavigate();

  const toggleSection = (section) => {
    if (isCollapsed && !isHovered) return; // Don't expand sections when sidebar is collapsed and not hovered
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Determine if sidebar should show expanded content
  const shouldShowExpanded = !isCollapsed || isHovered;

  return (
    <motion.div
      className="h-screen bg-[#16263F] text-white font-cairo"
      dir="rtl"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{
        width: isCollapsed && !isHovered ? 70 : 250,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
        type: "tween",
      }}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <motion.img
            src="	https://erp.thiet.edu.eg/public/assets/dist/img/logo.png"
            className="w-[40px] h-[35px]"
            alt=""
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          />
          <AnimatePresence mode="wait">
            {shouldShowExpanded && (
              <motion.div
                key="user-name"
                initial={{ opacity: 0, x: 20, width: 0 }}
                animate={{ opacity: 1, x: 0, width: "auto" }}
                exit={{ opacity: 0, x: 20, width: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <h2 className="text-[12px] whitespace-nowrap">
                  {" "}
                  كريم أحمد السيد عبدالقادر درويش{" "}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Home Button */}
        <div className="p-4">
          <motion.div
            className="nav-item has-treeview menu-open active py-[8px] border-t border-gray-300 !rounded-[10px] bg-[#5C6879]"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              to="/student"
              className={`nav-link rounded-[4px] bg-[#0996D4] !flex items-center ${
                isCollapsed && !isHovered ? "justify-center" : "gap-3"
              }`}
            >
              <motion.i
                className="nav-icon fas fa-tachometer-alt"
                whileHover={{ scale: 1.2, rotate: 12 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
              <AnimatePresence mode="wait">
                {shouldShowExpanded && (
                  <motion.div
                    key="home-text"
                    initial={{ opacity: 0, x: 20, width: 0 }}
                    animate={{ opacity: 1, x: 0, width: "auto" }}
                    exit={{ opacity: 0, x: 20, width: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="!m-0 text-[14px] whitespace-nowrap">
                      الرئيسيه
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          </motion.div>
        </div>

        {/* General Preparations Section */}
        <div className="mx-4 pb-2 border-b border-gray-400">
          <motion.button
            onClick={() => toggleSection("preparations")}
            className={`w-full flex items-center text-right py-3 px-4 hover:bg-slate-700 rounded-lg ${
              isCollapsed && !isHovered ? "justify-center" : "justify-between"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className={`flex items-center ${
                isCollapsed && !isHovered ? "justify-center" : "gap-3"
              }`}
            >
              <motion.div
                className="w-7 h-7"
                whileHover={{ scale: 1.2, rotate: 15 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <svg
                  className="svg-inline--fa fa-gears text-green"
                  aria-hidden="true"
                  focusable="false"
                  data-prefix="fas"
                  data-icon="gears"
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 512"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M286.3 155.1C287.4 161.9 288 168.9 288 175.1C288 183.1 287.4 190.1 286.3 196.9L308.5 216.7C315.5 223 318.4 232.1 314.7 241.7C312.4 246.1 309.9 252.2 307.1 257.2L304 262.6C300.1 267.6 297.7 272.4 294.2 277.1C288.5 284.7 278.5 287.2 269.5 284.2L241.2 274.9C230.5 283.8 218.3 290.9 205 295.9L198.1 324.9C197 334.2 189.8 341.6 180.4 342.8C173.7 343.6 166.9 344 160 344C153.1 344 146.3 343.6 139.6 342.8C130.2 341.6 122.1 334.2 121 324.9L114.1 295.9C101.7 290.9 89.5 283.8 78.75 274.9L50.53 284.2C41.54 287.2 31.52 284.7 25.82 277.1C22.28 272.4 18.98 267.5 15.94 262.5L12.92 257.2C10.13 252.2 7.592 247 5.324 241.7C1.62 232.1 4.458 223 11.52 216.7L33.7 196.9C32.58 190.1 31.1 183.1 31.1 175.1C31.1 168.9 32.58 161.9 33.7 155.1L11.52 135.3C4.458 128.1 1.62 119 5.324 110.3C7.592 104.1 10.13 99.79 12.91 94.76L15.95 89.51C18.98 84.46 22.28 79.58 25.82 74.89C31.52 67.34 41.54 64.83 50.53 67.79L78.75 77.09C89.5 68.25 101.7 61.13 114.1 56.15L121 27.08C122.1 17.8 130.2 10.37 139.6 9.231C146.3 8.418 153.1 8 160 8C166.9 8 173.7 8.418 180.4 9.23C189.8 10.37 197 17.8 198.1 27.08L205 56.15C218.3 61.13 230.5 68.25 241.2 77.09L269.5 67.79C278.5 64.83 288.5 67.34 294.2 74.89C297.7 79.56 300.1 84.42 304 89.44L307.1 94.83C309.9 99.84 312.4 105 314.7 110.3C318.4 119 315.5 128.1 308.5 135.3L286.3 155.1zM160 127.1C133.5 127.1 112 149.5 112 175.1C112 202.5 133.5 223.1 160 223.1C186.5 223.1 208 202.5 208 175.1C208 149.5 186.5 127.1 160 127.1zM484.9 478.3C478.1 479.4 471.1 480 464 480C456.9 480 449.9 479.4 443.1 478.3L423.3 500.5C416.1 507.5 407 510.4 398.3 506.7C393 504.4 387.8 501.9 382.8 499.1L377.4 496C372.4 492.1 367.6 489.7 362.9 486.2C355.3 480.5 352.8 470.5 355.8 461.5L365.1 433.2C356.2 422.5 349.1 410.3 344.1 397L315.1 390.1C305.8 389 298.4 381.8 297.2 372.4C296.4 365.7 296 358.9 296 352C296 345.1 296.4 338.3 297.2 331.6C298.4 322.2 305.8 314.1 315.1 313L344.1 306.1C349.1 293.7 356.2 281.5 365.1 270.8L355.8 242.5C352.8 233.5 355.3 223.5 362.9 217.8C367.6 214.3 372.5 210.1 377.5 207.9L382.8 204.9C387.8 202.1 392.1 199.6 398.3 197.3C407 193.6 416.1 196.5 423.3 203.5L443.1 225.7C449.9 224.6 456.9 224 464 224C471.1 224 478.1 224.6 484.9 225.7L504.7 203.5C511 196.5 520.1 193.6 529.7 197.3C535 199.6 540.2 202.1 545.2 204.9L550.5 207.9C555.5 210.1 560.4 214.3 565.1 217.8C572.7 223.5 575.2 233.5 572.2 242.5L562.9 270.8C571.8 281.5 578.9 293.7 583.9 306.1L612.9 313C622.2 314.1 629.6 322.2 630.8 331.6C631.6 338.3 632 345.1 632 352C632 358.9 631.6 365.7 630.8 372.4C629.6 381.8 622.2 389 612.9 390.1L583.9 397C578.9 410.3 571.8 422.5 562.9 433.2L572.2 461.5C575.2 470.5 572.7 480.5 565.1 486.2C560.4 489.7 555.6 492.1 550.6 496L545.2 499.1C540.2 501.9 534.1 504.4 529.7 506.7C520.1 510.4 511 507.5 504.7 500.5L484.9 478.3zM512 352C512 325.5 490.5 304 464 304C437.5 304 416 325.5 416 352C416 378.5 437.5 400 464 400C490.5 400 512 378.5 512 352z"
                  />
                </svg>
              </motion.div>
              <AnimatePresence mode="wait">
                {shouldShowExpanded && (
                  <motion.div
                    key="preparations-text"
                    initial={{ opacity: 0, x: 20, width: 0 }}
                    animate={{ opacity: 1, x: 0, width: "auto" }}
                    exit={{ opacity: 0, x: 20, width: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <span className="text-[14px] whitespace-nowrap">
                      الاعدادات العامة
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              {shouldShowExpanded && (
                <motion.div
                  key="preparations-chevron"
                  initial={{ opacity: 0, x: 20, width: 0 }}
                  animate={{ opacity: 1, x: 0, width: "auto" }}
                  exit={{ opacity: 0, x: 20, width: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <motion.div
                    animate={{ rotate: expandedSections.preparations ? 90 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronLeft className="w-7 h-7 !text-white" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <AnimatePresence>
            {expandedSections.preparations && shouldShowExpanded && (
              <motion.div
                key="preparations-expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="mt-1 pb-2 space-y-1 overflow-hidden"
              >
                <motion.button
                  onClick={() => navigate("/student/edit")}
                  className={`w-full text-white/70 hover:text-white text-right py-1 px-4 hover:bg-slate-700 rounded-lg flex items-center gap-3 ${
                    location.pathname == "/student/edit"
                      ? "bg-slate-500 text-white"
                      : ""
                  }`}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-6 h-6 border-2 border-slate-400 rounded-full"></div>
                  <span>تعديل البيانات</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Student Services Section */}
        <div className="px-4 pb-2">
          <motion.button
            onClick={() => toggleSection("services")}
            className={`w-full flex items-center text-right py-3 px-4 hover:bg-slate-700 rounded-lg ${
              isCollapsed && !isHovered ? "justify-center" : "justify-between"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className={`flex items-center ${
                isCollapsed && !isHovered ? "justify-center" : "gap-3"
              }`}
            >
              <motion.div
                className="w-7 h-7"
                whileHover={{ scale: 1.2, rotate: 15 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <svg
                  className="svg-inline--fa fa-gears text-green"
                  aria-hidden="true"
                  focusable="false"
                  data-prefix="fas"
                  data-icon="gears"
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 512"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M286.3 155.1C287.4 161.9 288 168.9 288 175.1C288 183.1 287.4 190.1 286.3 196.9L308.5 216.7C315.5 223 318.4 232.1 314.7 241.7C312.4 246.1 309.9 252.2 307.1 257.2L304 262.6C300.1 267.6 297.7 272.4 294.2 277.1C288.5 284.7 278.5 287.2 269.5 284.2L241.2 274.9C230.5 283.8 218.3 290.9 205 295.9L198.1 324.9C197 334.2 189.8 341.6 180.4 342.8C173.7 343.6 166.9 344 160 344C153.1 344 146.3 343.6 139.6 342.8C130.2 341.6 122.1 334.2 121 324.9L114.1 295.9C101.7 290.9 89.5 283.8 78.75 274.9L50.53 284.2C41.54 287.2 31.52 284.7 25.82 277.1C22.28 272.4 18.98 267.5 15.94 262.5L12.92 257.2C10.13 252.2 7.592 247 5.324 241.7C1.62 232.1 4.458 223 11.52 216.7L33.7 196.9C32.58 190.1 31.1 183.1 31.1 175.1C31.1 168.9 32.58 161.9 33.7 155.1L11.52 135.3C4.458 128.1 1.62 119 5.324 110.3C7.592 104.1 10.13 99.79 12.91 94.76L15.95 89.51C18.98 84.46 22.28 79.58 25.82 74.89C31.52 67.34 41.54 64.83 50.53 67.79L78.75 77.09C89.5 68.25 101.7 61.13 114.1 56.15L121 27.08C122.1 17.8 130.2 10.37 139.6 9.231C146.3 8.418 153.1 8 160 8C166.9 8 173.7 8.418 180.4 9.23C189.8 10.37 197 17.8 198.1 27.08L205 56.15C218.3 61.13 230.5 68.25 241.2 77.09L269.5 67.79C278.5 64.83 288.5 67.34 294.2 74.89C297.7 79.56 300.1 84.42 304 89.44L307.1 94.83C309.9 99.84 312.4 105 314.7 110.3C318.4 119 315.5 128.1 308.5 135.3L286.3 155.1zM160 127.1C133.5 127.1 112 149.5 112 175.1C112 202.5 133.5 223.1 160 223.1C186.5 223.1 208 202.5 208 175.1C208 149.5 186.5 127.1 160 127.1zM484.9 478.3C478.1 479.4 471.1 480 464 480C456.9 480 449.9 479.4 443.1 478.3L423.3 500.5C416.1 507.5 407 510.4 398.3 506.7C393 504.4 387.8 501.9 382.8 499.1L377.4 496C372.4 492.1 367.6 489.7 362.9 486.2C355.3 480.5 352.8 470.5 355.8 461.5L365.1 433.2C356.2 422.5 349.1 410.3 344.1 397L315.1 390.1C305.8 389 298.4 381.8 297.2 372.4C296.4 365.7 296 358.9 296 352C296 345.1 296.4 338.3 297.2 331.6C298.4 322.2 305.8 314.1 315.1 313L344.1 306.1C349.1 293.7 356.2 281.5 365.1 270.8L355.8 242.5C352.8 233.5 355.3 223.5 362.9 217.8C367.6 214.3 372.5 210.1 377.5 207.9L382.8 204.9C387.8 202.1 392.1 199.6 398.3 197.3C407 193.6 416.1 196.5 423.3 203.5L443.1 225.7C449.9 224.6 456.9 224 464 224C471.1 224 478.1 224.6 484.9 225.7L504.7 203.5C511 196.5 520.1 193.6 529.7 197.3C535 199.6 540.2 202.1 545.2 204.9L550.5 207.9C555.5 210.1 560.4 214.3 565.1 217.8C572.7 223.5 575.2 233.5 572.2 242.5L562.9 270.8C571.8 281.5 578.9 293.7 583.9 306.1L612.9 313C622.2 314.1 629.6 322.2 630.8 331.6C631.6 338.3 632 345.1 632 352C632 358.9 631.6 365.7 630.8 372.4C629.6 381.8 622.2 389 612.9 390.1L583.9 397C578.9 410.3 571.8 422.5 562.9 433.2L572.2 461.5C575.2 470.5 572.7 480.5 565.1 486.2C560.4 489.7 555.6 492.1 550.6 496L545.2 499.1C540.2 501.9 534.1 504.4 529.7 506.7C520.1 510.4 511 507.5 504.7 500.5L484.9 478.3zM512 352C512 325.5 490.5 304 464 304C437.5 304 416 325.5 416 352C416 378.5 437.5 400 464 400C490.5 400 512 378.5 512 352z"
                  />
                </svg>
              </motion.div>
              <AnimatePresence mode="wait">
                {shouldShowExpanded && (
                  <motion.div
                    key="services-text"
                    initial={{ opacity: 0, x: 20, width: 0 }}
                    animate={{ opacity: 1, x: 0, width: "auto" }}
                    exit={{ opacity: 0, x: 20, width: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <span className="text-[14px] whitespace-nowrap">
                      الخدمات الطلابية
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              {shouldShowExpanded && (
                <motion.div
                  key="services-chevron"
                  initial={{ opacity: 0, x: 20, width: 0 }}
                  animate={{ opacity: 1, x: 0, width: "auto" }}
                  exit={{ opacity: 0, x: 20, width: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <motion.div
                    animate={{ rotate: expandedSections.services ? 90 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronLeft className="w-7 h-7 !text-white" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <AnimatePresence>
            {expandedSections.services && shouldShowExpanded && (
              <motion.div
                key="services-expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="mr-8 mt-2 space-y-1 overflow-hidden"
              >
                <div className="mt-1 pb-2 space-y-1">
                  <motion.button
                    onClick={() => navigate("/student/result")}
                    className={`w-full text-white/70 hover:text-white text-right py-1 px-4 hover:bg-slate-700 rounded-lg flex items-center gap-3 ${
                      location.pathname == "/student/result"
                        ? "bg-slate-500 text-white"
                        : ""
                    }`}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-6 h-6 border-2 border-slate-400 rounded-full"></div>
                    <span>الغياب والمتابعة</span>
                  </motion.button>
                  <motion.button
                    onClick={() => navigate("/student/subjects/noPass")}
                    className={`w-full text-white/70 hover:text-white text-right py-1 px-4 hover:bg-slate-700 rounded-lg flex items-center gap-3 ${
                      location.pathname == "/student/subjects/noPass"
                        ? "bg-slate-500 text-white"
                        : ""
                    }`}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-6 h-6 border-2 border-slate-400 rounded-full"></div>
                    <span>المواد المتبقية</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

const ChevrIcon = (
  <svg
    className="svg-inline--fa fa-angle-left right"
    aria-hidden="true"
    focusable="false"
    data-prefix="fas"
    data-icon="angle-left"
    role="img"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 512"
    data-fa-i2svg=""
  >
    <path
      fill="currentColor"
      d="M192 448c-8.188 0-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L77.25 256l137.4 137.4c12.5 12.5 12.5 32.75 0 45.25C208.4 444.9 200.2 448 192 448z"
    />
  </svg>
);
