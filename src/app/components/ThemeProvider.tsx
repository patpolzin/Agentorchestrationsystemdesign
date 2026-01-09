import { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  accentColor: string;
  setTheme: (theme: 'light' | 'dark') => void;
  setAccentColor: (color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const accentColors = {
  burgundy: {
    primary: '#D95A8D',
    light: '#E87AA7',
    dark: '#C74479',
    darker: '#A93366',
  },
  blue: {
    primary: '#64B5F6',
    light: '#90CAF9',
    dark: '#42A5F5',
    darker: '#1E88E5',
  },
  green: {
    primary: '#34D399',
    light: '#6EE7B7',
    dark: '#10B981',
    darker: '#059669',
  },
  orange: {
    primary: '#FFB74D',
    light: '#FFD54F',
    dark: '#FFA726',
    darker: '#F57C00',
  },
  purple: {
    primary: '#BA68C8',
    light: '#CE93D8',
    dark: '#AB47BC',
    darker: '#8E24AA',
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('agent-inc-theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [accentColor, setAccentColorState] = useState(() => {
    const saved = localStorage.getItem('agent-inc-accent');
    return saved || 'burgundy';
  });

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem('agent-inc-theme', newTheme);
  };

  const setAccentColor = (color: string) => {
    setAccentColorState(color);
    localStorage.setItem('agent-inc-accent', color);
  };

  useEffect(() => {
    const root = document.documentElement;
    const colors = accentColors[accentColor as keyof typeof accentColors];

    // Apply theme class
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    // Apply light theme colors
    if (theme === 'light') {
      root.style.setProperty('--background', '#FFFFFF');
      root.style.setProperty('--foreground', '#21131A');
      root.style.setProperty('--card', '#F3F4F6');
      root.style.setProperty('--card-foreground', '#21131A');
      root.style.setProperty('--popover', '#FFFFFF');
      root.style.setProperty('--popover-foreground', '#21131A');
      root.style.setProperty('--secondary', '#F3F4F6');
      root.style.setProperty('--secondary-foreground', '#21131A');
      root.style.setProperty('--muted', '#E5E7EB');
      root.style.setProperty('--muted-foreground', '#6B7280');
      root.style.setProperty('--accent', '#F3F4F6');
      root.style.setProperty('--accent-foreground', '#21131A');
      root.style.setProperty('--destructive', '#DC2626');
      root.style.setProperty('--destructive-foreground', '#FFFFFF');
      root.style.setProperty('--border', '#E5E7EB');
      root.style.setProperty('--input', '#F3F4F6');
      root.style.setProperty('--ring', colors.primary);
      root.style.setProperty('--sidebar', '#F9FAFB');
      root.style.setProperty('--sidebar-foreground', '#21131A');
      root.style.setProperty('--sidebar-accent', '#F3F4F6');
      root.style.setProperty('--sidebar-accent-foreground', '#21131A');
      root.style.setProperty('--sidebar-border', '#E5E7EB');
      root.style.setProperty('--sidebar-ring', colors.primary);
      
      // Light theme background with soft gradient
      root.style.setProperty('--background-gradient-from', '#FFFFFF');
      root.style.setProperty('--background-gradient-to', '#F9FAFB');
    } else {
      // Dark theme using design bible colors
      root.style.setProperty('--background', '#21131A');
      root.style.setProperty('--foreground', '#F3F4F6');
      root.style.setProperty('--card', '#2D1F27');
      root.style.setProperty('--card-foreground', '#F3F4F6');
      root.style.setProperty('--popover', '#2D1F27');
      root.style.setProperty('--popover-foreground', '#F3F4F6');
      root.style.setProperty('--secondary', '#374151');
      root.style.setProperty('--secondary-foreground', '#F3F4F6');
      root.style.setProperty('--muted', '#3D2932');
      root.style.setProperty('--muted-foreground', '#9CA3AF');
      root.style.setProperty('--accent', '#374151');
      root.style.setProperty('--accent-foreground', '#F3F4F6');
      root.style.setProperty('--destructive', '#DC2626');
      root.style.setProperty('--destructive-foreground', '#F3F4F6');
      root.style.setProperty('--border', '#3D2932');
      root.style.setProperty('--input', '#2D1F27');
      root.style.setProperty('--ring', colors.primary);
      root.style.setProperty('--sidebar', '#2D1F27');
      root.style.setProperty('--sidebar-foreground', '#F3F4F6');
      root.style.setProperty('--sidebar-accent', '#374151');
      root.style.setProperty('--sidebar-accent-foreground', '#F3F4F6');
      root.style.setProperty('--sidebar-border', '#3D2932');
      root.style.setProperty('--sidebar-ring', colors.primary);
      
      // Dark theme background with soft accent glow
      root.style.setProperty('--background-gradient-from', '#21131A');
      root.style.setProperty('--background-gradient-to', colors.primary + '10');
    }

    // Apply accent color
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', '#FFFFFF');
    root.style.setProperty('--sidebar-primary', colors.primary);
    root.style.setProperty('--sidebar-primary-foreground', '#FFFFFF');
    
    // Custom accent properties
    root.style.setProperty('--accent-primary', colors.primary);
    root.style.setProperty('--accent-light', colors.light);
    root.style.setProperty('--accent-dark', colors.dark);
    root.style.setProperty('--accent-darker', colors.darker);
  }, [theme, accentColor]);

  return (
    <ThemeContext.Provider value={{ theme, accentColor, setTheme, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { accentColors };

// Helper functions for color manipulation
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

function adjustColor(rgb: { r: number; g: number; b: number }, amount: number): string {
  const r = Math.max(0, Math.min(255, Math.round(rgb.r + (rgb.r * amount))));
  const g = Math.max(0, Math.min(255, Math.round(rgb.g + (rgb.g * amount))));
  const b = Math.max(0, Math.min(255, Math.round(rgb.b + (rgb.b * amount))));
  return `rgb(${r}, ${g}, ${b})`;
}