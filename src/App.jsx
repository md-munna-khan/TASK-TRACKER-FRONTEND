import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import TasksPage from "./pages/TasksPage";
import { getAuthFlag } from "./utils/auth";
import Header from "./components/Header";

import { Toaster } from "sonner";

function Protected({ children }) {
  const ok = getAuthFlag();
  if (!ok) return <Navigate to="/login" replace />;
  return children;
}
export default function App() {
  return (
    <div className=" bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <Protected>
                <TasksPage />
              </Protected>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Toaster position="bottom-right" richColors expand={true} />
    </div>
  );
}
