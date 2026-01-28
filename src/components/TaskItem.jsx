import React from "react";
import { Button } from "./ui/button";
import Card from "./ui/card";
import { Pencil, Trash2, Calendar, Circle } from "lucide-react";

export default function TaskItem({ task, onEdit, onDelete }) {

  const priorityStyles = {
    high: "bg-red-50 text-red-600 border-red-100",
    medium: "bg-amber-50 text-amber-600 border-amber-100",
    low: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  const currentPriority = task.priority?.toLowerCase() || "medium";

  return (
    <Card className="group border border-slate-200 bg-white p-5 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 rounded-xl relative overflow-hidden">
   
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${
        currentPriority === 'high' ? 'bg-red-500' : 
        currentPriority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
      }`} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-base font-bold text-slate-800 tracking-tight capitalize">
              {task.title}
            </h3>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${priorityStyles[currentPriority]}`}>
              {task.priority}
            </span>
          </div>

          <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 md:line-clamp-1">
            {task.description}
          </p>

          <div className="flex items-center gap-5 text-[12px] font-medium text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-300" />
              <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Circle 
                size={8} 
                className={`${task.status === 'Completed' ? 'fill-emerald-500 text-emerald-500' : 'fill-primary text-primary'}`} 
              />
              <span className="text-slate-600">{task.status}</span>
            </div>
          </div>
        </div>

     
        <div className="flex  items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-50">
          <Button 
            onClick={onEdit}
            variant="outline" 
            className="flex-1 md:flex h-9 px-3 gap-2 text-indigo-600 border-indigo-50 hover:bg-indigo-600 hover:text-white transition-colors rounded-lg"
          >
            <Pencil size={15} />
            {/* <span className="text-xs">Edit</span> */}
          </Button>
          <Button 
            onClick={() => onDelete(task._id || task.id)}
            variant="outline" 
            className="flex-1 md:flex h-9 px-3 gap-2 text-red-600 border-red-50 hover:bg-red-600 hover:text-white transition-colors rounded-lg"
          >
            <Trash2 size={15} />
            {/* <span className="text-xs">Delete</span> */}
          </Button>
        </div>
      </div>
    </Card>
  );
}