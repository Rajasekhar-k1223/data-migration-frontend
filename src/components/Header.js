import React from 'react'
import { Home, Bell, User, Settings, LogOut, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
const Header = () => {
    const navigate = useNavigate();
    const jobs = () => { 
        navigate("/jobs")
    }
  return (
       <header className="w-full bg-blue-600 text-white flex justify-between items-center p-4 shadow-md">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Database Migration</h1>
        </div>
        <div className="flex items-center gap-6">
          <Home size={28} className="cursor-pointer" />
          <Briefcase onClick={jobs} size={24} className="cursor-pointer hover:text-gray-200" />
          <Bell size={24} className="cursor-pointer hover:text-gray-200" />
          <User size={24} className="cursor-pointer hover:text-gray-200" />
          <Settings size={24} className="cursor-pointer hover:text-gray-200" />
          <LogOut size={24} className="cursor-pointer hover:text-gray-200" />
        </div>
      </header>
  )
}


export default Header;