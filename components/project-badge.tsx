'use client';

import { Badge } from "@/components/ui/badge";

interface ProjectBadgeProps {
  projectName: string;
  className?: string;
}

export function ProjectBadge({ projectName, className = "" }: ProjectBadgeProps) {
  return (
    <div className={`fixed top-4 right-4 z-50 ${className}`}>
      <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-4 py-2 text-sm font-medium shadow-2xl animate-pulse">
        🚀 Live Demo: {projectName}
      </Badge>
    </div>
  );
}