import React, { useState } from "react";
import { TaskPriority, TaskStatus } from "../constants";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { LayoutGrid, Calendar, AlertCircle, CheckCircle2 } from "lucide-react";

export default function TaskForm({ onSave, initial = null }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [dueDate, setDueDate] = useState(
    initial?.dueDate ? new Date(initial.dueDate).toISOString().slice(0, 10) : ""
  );
  const [status, setStatus] = useState(initial?.status || TaskStatus.PENDING);
  const [priority, setPriority] = useState(initial?.priority || TaskPriority.MEDIUM);

  function submit(e) {
    e && e.preventDefault();
    if (!title || !description || !dueDate) {
      toast.error("Please fill required fields");
      return;
    }
    const payload = {
      title,
      description,
      dueDate: new Date(dueDate).toISOString(),
      status,
      priority,
    };

    if (initial?._id) payload._id = initial._id;
    onSave(payload);
    
    if (!initial) {
      setTitle("");
      setDescription("");
      setDueDate("");
      setStatus(TaskStatus.PENDING);
      setPriority(TaskPriority.MEDIUM);
    }
  }

  return (
    <div className="card max-w-2xl mx-auto border border-slate-200 bg-white shadow-xl shadow-slate-200/40 p-6 sm:p-8 rounded-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <LayoutGrid className="text-primary" size={20} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 tracking-tight">
          {initial ? "Edit Task" : "Create New Task"}
        </h3>
      </div>

      <form className="space-y-5" onSubmit={submit}>
 
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold text-slate-700">Title</Label>
          <Input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g. Design Landing Page"
            className="h-11 focus:ring-primary/20 border-slate-200"
          />
        </div>

     
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold text-slate-700">Description</Label>
          <Textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Briefly describe the task objectives..."
            className="min-h-[100px] focus:ring-primary/20 border-slate-200 resize-none"
          />
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Calendar size={14} /> Due Date
            </Label>
            <Input 
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
              className="h-11 border-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <CheckCircle2 size={14} /> Status
            </Label>
            <Select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
            >
              {Object.values(TaskStatus).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <AlertCircle size={14} /> Priority Level
            </Label>
            <Select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="h-11 border-slate-200 bg-slate-50 focus:bg-white"
            >
              {Object.values(TaskPriority).map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </Select>
          </div>
        </div>

      
        <div className="pt-4 flex justify-end">
          <Button 
            type="submit" 
            className="w-full sm:w-auto min-w-[140px] h-11 bg-primary hover:bg-primary/90 text-white font-bold transition-all active:scale-95 rounded-xl shadow-lg shadow-primary/20"
          >
            {initial ? "Save Changes" : "Add Task"}
          </Button>
        </div>
      </form>
    </div>
  );
}