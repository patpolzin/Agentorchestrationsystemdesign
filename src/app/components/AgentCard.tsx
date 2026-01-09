import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { MessageSquare, Zap, Heart, Pencil } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import ceoIcon from 'figma:asset/186219eb8286d5005076cc16ebe6beea1f6d3d2c.png';
import ctoIcon from 'figma:asset/2b08744a78138003ab4d81d7cf3b8f9bc2d25e40.png';
import analystIcon from 'figma:asset/8b10a279f6a89d7611d84167d4e8be78d05d8927.png';
import designerIcon from 'figma:asset/2734a8bbdc285b86de3e52b84366ab8a5f7714fc.png';
import developerIcon from 'figma:asset/eef719dad2158575b9f9c61dde749a282c6b29e2.png';
import financeIcon from 'figma:asset/00bcaca1a2c6c18f9d0813186433a4a5ac8c1515.png';
import hrIcon from 'figma:asset/d84ea2913abed074a415f7e7d6964f1a6673e2af.png';
import marketerIcon from 'figma:asset/32d663b6d14012918c018fd11ac9aeda31cc2b5d.png';
import salesIcon from 'figma:asset/d0d8947ed79c4c63579fe5f3cb82ac8223fa7e4b.png';
import supportIcon from 'figma:asset/afe05ef47d2b9669679266a69a42d2021a83be07.png';

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'training';
  level: number;
  experience: number;
  morale: number;
  skills: string[];
  avatar: string;
}

interface AgentCardProps {
  agent: Agent;
  onClick?: () => void;
  onEdit?: (agentId: string) => void;
}

// Function to map roles to department icons
function getDepartmentIcon(role: string): string | null {
  const roleLower = role.toLowerCase();
  
  // CEO mapping
  if (roleLower.includes('ceo') || roleLower.includes('product manager') || roleLower.includes('manager')) {
    return ceoIcon;
  }
  
  // CTO/Developer mapping
  if (roleLower.includes('cto') || roleLower.includes('developer') || roleLower.includes('engineer') || roleLower.includes('tech')) {
    return developerIcon;
  }
  
  // Designer mapping
  if (roleLower.includes('designer') || roleLower.includes('design') || roleLower.includes('ui') || roleLower.includes('ux')) {
    return designerIcon;
  }
  
  // Analyst mapping
  if (roleLower.includes('analyst') || roleLower.includes('data') || roleLower.includes('qa')) {
    return analystIcon;
  }
  
  // Finance mapping
  if (roleLower.includes('finance') || roleLower.includes('accounting') || roleLower.includes('budget')) {
    return financeIcon;
  }
  
  // HR mapping
  if (roleLower.includes('hr') || roleLower.includes('human resources') || roleLower.includes('recruitment')) {
    return hrIcon;
  }
  
  // Marketer mapping
  if (roleLower.includes('marketer') || roleLower.includes('marketing') || roleLower.includes('advertising')) {
    return marketerIcon;
  }
  
  // Sales mapping
  if (roleLower.includes('sales') || roleLower.includes('salesperson') || roleLower.includes('sales representative')) {
    return salesIcon;
  }
  
  // Support mapping
  if (roleLower.includes('support') || roleLower.includes('customer service') || roleLower.includes('helpdesk')) {
    return supportIcon;
  }
  
  return null;
}

export function AgentCard({ agent, onClick, onEdit }: AgentCardProps) {
  const { accentColor } = useTheme();
  
  const statusColors = {
    active: 'bg-green-500',
    idle: 'bg-yellow-500',
    training: 'bg-blue-500'
  };

  const statusLabels = {
    active: 'Active',
    idle: 'Idle',
    training: 'Training'
  };

  const departmentIcon = getDepartmentIcon(agent.role);
  
  // Calculate hue rotation for department icons based on accent color
  const getIconFilter = () => {
    const hueRotations: Record<string, number> = {
      burgundy: 340,
      blue: 200,
      green: 140,
      orange: 20,
      purple: 280,
    };
    const hue = hueRotations[accentColor] || 340;
    return `hue-rotate(${hue}deg) saturate(1.3) brightness(1.15)`;
  };

  return (
    <div 
      onClick={onClick}
      className="bg-card border border-border rounded-lg p-5 hover:border-[var(--accent-primary)] transition-all cursor-pointer group relative"
    >
      {/* Department Icon Badge - Top Right Corner */}
      {departmentIcon && (
        <div className="absolute top-3 right-3 w-8 h-8 bg-[var(--accent-primary)]/10 backdrop-blur-sm rounded-lg border border-[var(--accent-primary)]/20 flex items-center justify-center p-1.5">
          <img 
            src={departmentIcon} 
            alt="Department" 
            className="w-full h-full object-contain" 
            style={{ filter: getIconFilter() }}
          />
        </div>
      )}

      {/* Header with Avatar and Status */}
      <div className="flex items-start gap-4 mb-4">
        {/* 32-bit Character Avatar */}
        <div className="relative">
          <div className="w-20 h-20 bg-muted rounded-lg border-2 border-[var(--accent-darker)] flex items-center justify-center text-4xl">
            {agent.avatar}
          </div>
          <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${statusColors[agent.status]} border-2 border-card`} />
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3 className="text-lg text-foreground mb-1">{agent.name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{agent.role}</p>
          <Badge variant="outline" className="text-xs border-[var(--accent-darker)] text-[var(--accent-primary)]">
            Level {agent.level}
          </Badge>
        </div>

        {/* Message Button */}
        <button className="p-2 rounded-lg bg-muted text-[var(--accent-primary)] hover:bg-accent hover:text-accent-foreground transition-all opacity-0 group-hover:opacity-100">
          <MessageSquare className="w-4 h-4" />
        </button>

        {/* Edit Button */}
        {onEdit && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onEdit(agent.id);
            }}
            className="p-2 rounded-lg bg-muted text-[var(--accent-primary)] hover:bg-accent hover:text-accent-foreground transition-all opacity-0 group-hover:opacity-100"
          >
            <Pencil className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Experience Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Experience</span>
          <span>{agent.experience}%</span>
        </div>
        <Progress value={agent.experience} className="h-2 bg-muted" />
      </div>

      {/* Morale Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <div className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            <span>Morale</span>
          </div>
          <span>{agent.morale}%</span>
        </div>
        <Progress value={agent.morale} className="h-2 bg-muted" />
      </div>

      {/* Skills */}
      <div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
          <Zap className="w-3 h-3" />
          <span>Skills</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {agent.skills.map((skill, index) => (
            <span 
              key={index}
              className="px-2 py-1 text-xs bg-muted text-foreground rounded border border-[var(--accent-darker)]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}