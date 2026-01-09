import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Calendar, GitBranch, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in-progress' | 'qa' | 'completed' | 'delayed';
  progress: number;
  deadline: string;
  assignedAgents: number;
  repository: string;
  phase: string;
}

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const statusConfig = {
    planning: { color: 'bg-blue-500', label: 'Planning', icon: Calendar },
    'in-progress': { color: 'bg-yellow-500', label: 'In Progress', icon: AlertCircle },
    qa: { color: 'bg-purple-500', label: 'QA Buffer', icon: CheckCircle2 },
    completed: { color: 'bg-green-500', label: 'Completed', icon: CheckCircle2 },
    delayed: { color: 'bg-red-500', label: 'Delayed', icon: AlertCircle }
  };

  const config = statusConfig[project.status];
  const StatusIcon = config.icon;

  return (
    <div 
      onClick={onClick}
      className="bg-card border border-border rounded-lg p-5 hover:border-[var(--accent-primary)] transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg text-foreground mb-1">{project.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
        </div>
        <Badge 
          variant="outline" 
          className={`flex items-center gap-1 border-[${config.color}] text-white ml-3`}
          style={{ borderColor: config.color.replace('bg-', '#'), backgroundColor: config.color.replace('bg-', '#') + '20' }}
        >
          <StatusIcon className="w-3 h-3" />
          {config.label}
        </Badge>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Progress: {project.phase}</span>
          <span>{project.progress}%</span>
        </div>
        <Progress value={project.progress} className="h-2 bg-muted" />
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{project.deadline}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <GitBranch className="w-3 h-3" />
            <span className="truncate max-w-[120px]">{project.repository}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 bg-muted rounded-full text-[var(--accent-primary)]">
          <span>{project.assignedAgents} agents</span>
        </div>
      </div>
    </div>
  );
}