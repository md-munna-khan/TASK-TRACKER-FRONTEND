import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, LogIn, CheckSquare } from "lucide-react";


import { Button } from "@/components/ui/button";



import { clearAuthFlag, logoutRequest, getAuthFlag } from "../utils/auth";

import { toast } from "sonner";

export default function Header() {
  const token = getAuthFlag();
  const navigate = useNavigate();


  async function logout() {
    try {
      await logoutRequest();
    } catch (e) {
   
    }
    clearAuthFlag();
    toast.success("You have been successfully signed out.");
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-10 w-full border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 h-16 flex justify-between items-center max-w-5xl">
        
     
        <Link 
          to="/" 
          className="flex items-center gap-2 transition-opacity hover:opacity-90"
        >
          <div className="bg-primary p-1.5 rounded-lg">
            <CheckSquare className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 hidden sm:inline-block">
            TaskTracker
          </span>
        </Link>


        <nav className="flex items-center gap-2">
          {token ? (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={logout} 
              className=" hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          ) : (
            <Button 
              asChild 
              size="sm" 
              variant="default" 
              className="shadow-sm"
            >
              <Link to="/login">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}