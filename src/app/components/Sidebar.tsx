import { LayoutDashboard, Users, Briefcase, GraduationCap, Settings, MessageSquare } from 'lucide-react';
import logo from 'figma:asset/e7f348e0a1006cad411b2fb1e0a99bcc214a2062.png';
import { useTheme, accentColors } from './ThemeProvider';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const { theme, accentColor } = useTheme();
  
  // Get the current accent colors
  const currentAccent = accentColors[accentColor as keyof typeof accentColors];
  
  // Calculate hue rotation for the logo based on accent color
  const getLogoFilter = () => {
    // Hue rotation values for all accent colors (works for both light and dark)
    const hueRotations: Record<string, number> = {
      burgundy: 340, // Shift toward the pink #D95A8D
      blue: 200,
      green: 140,
      orange: 20,
      purple: 280,
    };
    
    const hue = hueRotations[accentColor] || 340;
    
    // Always use dark mode logo styling for consistent branding
    return `hue-rotate(${hue}deg) saturate(1.3) brightness(1.15)`;
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'agents', label: 'Your Team', icon: Users },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'training', label: 'Training', icon: GraduationCap },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <img 
          src={logo} 
          alt="Agent Inc." 
          className="w-full h-auto transition-all duration-300"
          style={{
            filter: getLogoFilter()
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${isActive 
                  ? 'bg-[var(--accent-primary)] text-primary-foreground shadow-lg' 
                  : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }
              `}
              style={isActive ? {
                backgroundColor: 'var(--accent-primary)',
                boxShadow: '0 10px 25px -5px var(--accent-primary)40'
              } : {}}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground text-center">
          Agent Inc. © 2026
        </div>
      </div>
    </div>
  );
}