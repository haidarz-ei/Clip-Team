import { Clip } from "@shared/schema";
import { Play, Clock, Download, MoreVertical, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useDeleteClip } from "@/hooks/use-clips";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface ClipCardProps {
  clip: Clip;
}

export function ClipCard({ clip }: ClipCardProps) {
  const { user } = useAuth();
  const deleteClip = useDeleteClip();
  const { toast } = useToast();

  const handleDelete = async () => {
    try {
      await deleteClip.mutateAsync(clip.id);
      toast({ title: "Clip deleted", description: "The clip has been removed from the library." });
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete clip.", variant: "destructive" });
    }
  };

  // Mock duration formatter
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="group relative rounded-xl overflow-hidden bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Thumbnail / Video Placeholder */}
      <div className="aspect-video bg-black/40 relative overflow-hidden">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
          <button className="w-12 h-12 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg shadow-primary/30 backdrop-blur-sm hover:bg-primary transition-colors">
            <Play className="w-5 h-5 ml-1" fill="currentColor" />
          </button>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-md rounded-md text-xs font-medium text-white flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formatDuration(clip.duration || 0)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-semibold text-white line-clamp-1 group-hover:text-primary transition-colors">{clip.title}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{clip.description || "No description"}</p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground hover:text-white">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-white/10">
              <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer" onClick={handleDelete}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {clip.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-muted-foreground border border-white/5">
                #{tag}
              </span>
            ))}
          </div>
          <Button size="sm" variant="secondary" className="h-7 text-xs bg-white/5 hover:bg-white/10 text-white border border-white/10">
            <Download className="w-3 h-3 mr-1.5" />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
