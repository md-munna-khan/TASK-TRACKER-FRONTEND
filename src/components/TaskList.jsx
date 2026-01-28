


import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Plus, ClipboardList } from "lucide-react";

import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../store/tasksSlice";


import { LoadingScreen } from "./ui/loading";
import { toast } from "sonner";

export default function TaskList() {
  const [editing, setEditing] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const dispatch = useDispatch();


  const tasks = useSelector((s) => s.tasks.items || []);
  const loading = useSelector((s) => s.tasks.loading);

  useEffect(() => {
    dispatch(fetchTasks())
      .unwrap()
      .catch(() => toast.error("Failed to load tasks"));
  }, [dispatch]);

  const handleSave = async (payload) => {
    try {
      if (editing) {
        await dispatch(updateTask(payload)).unwrap();
        toast.success("Task updated successfully");
      } else {
        await dispatch(createTask(payload)).unwrap();
        toast.success("Task created successfully");
      }
    } catch {
      toast.error("Save failed");
    } finally {
      setEditing(null);
      setIsAdding(false);
    }
  };

  return (
    <div className="container mx-auto bg-gray-50 p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded"
        >
          <Plus size={18} /> Add Task
        </button>
      </div>

     
      {(isAdding || editing) && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              {editing ? "Edit Task" : "Create Task"}
            </h2>
            <TaskForm initial={editing} onSave={handleSave} />
            <button
              onClick={() => {
                setEditing(null);
                setIsAdding(false);
              }}
              className="mt-4 text-sm text-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    
      {loading ? (
        <p><LoadingScreen /></p>
      ) : tasks.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <ClipboardList size={40} className="mx-auto mb-4" />
          No tasks found
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={() => setEditing(task)}
              onDelete={async (id) => {
                try {
                  await dispatch(deleteTask(id)).unwrap();
                  toast.success("Task deleted");
                } catch {
                  toast.error("Delete failed");
                }
              }}
              onUpdate={async (payload) => {
                try {
                  await dispatch(updateTask(payload)).unwrap();
                  toast.success("Task updated");
                } catch {
                  toast.error("Update failed");
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
