import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthFlag, loginRequest } from "../utils/auth";

import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("Admin123@");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast.error("Provide a valid email");
      return;
    }

    if (!password || password.length < 4) {
      toast.error("Provide a valid password");
      return;
    }

    try {
      await loginRequest(email, password);
      setAuthFlag();
      toast.success("Logged in successfully");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "Login failed");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Login</h2>
          <p className="text-sm text-gray-500 mt-1">Enter your credentials to access your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Email</Label>
            <Input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@gmail.com" 
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Password</Label>
            <Input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••" 
              className="w-full"
            />
          </div>

          <Button type="submit" className="w-full mt-2 font-semibold">
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}