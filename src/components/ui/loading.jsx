import { Loader2 } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        {/* Animated Spinner */}
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        
        <div className="space-y-1 text-center">
          <p className="text-lg font-semibold tracking-tight">Syncing your tasks</p>
          <p className="text-sm text-muted-foreground animate-pulse">
            Just a moment...
          </p>
        </div>
      </div>
    </div>
  );
}