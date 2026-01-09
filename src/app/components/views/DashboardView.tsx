import { AgentCard } from '../AgentCard';
import { TrendingUp, Activity, Award, Users } from 'lucide-react';
import { Button } from '../ui/button';

const mockAgents = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Product Manager',
    status: 'active' as const,
    level: 12,
    experience: 75,
    morale: 90,
    skills: ['Planning', 'PRDs', 'Strategy'],
    avatar: '👩‍💼'
  },
  {
    id: '2',
    name: 'Marcus Dev',
    role: 'Senior Developer',
    status: 'active' as const,
    level: 15,
    experience: 88,
    morale: 85,
    skills: ['React', 'Node.js', 'TypeScript'],
    avatar: '👨‍💻'
  },
  {
    id: '3',
    name: 'Luna Design',
    role: 'UI/UX Designer',
    status: 'idle' as const,
    level: 10,
    experience: 65,
    morale: 78,
    skills: ['Figma', 'Branding', 'UI'],
    avatar: '👩‍🎨'
  },
  {
    id: '4',
    name: 'Alex QA',
    role: 'QA Specialist',
    status: 'training' as const,
    level: 8,
    experience: 45,
    morale: 92,
    skills: ['Testing', 'Debugging', 'Automation'],
    avatar: '🔍'
  }
];

export function DashboardView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Welcome back, Boss! 👋</h1>
          <p className="text-muted-foreground">Your team is making great progress today</p>
        </div>
        <Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
          + New Project
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Users className="w-6 h-6" />}
          label="Active Agents"
          value="12"
          change="+2 this week"
          color="var(--accent-primary)"
        />
        <StatCard 
          icon={<Activity className="w-6 h-6" />}
          label="Projects"
          value="8"
          change="3 in QA buffer"
          color="#4CAF50"
        />
        <StatCard 
          icon={<Award className="w-6 h-6" />}
          label="Completed"
          value="24"
          change="+5 this month"
          color="#FFB74D"
        />
        <StatCard 
          icon={<TrendingUp className="w-6 h-6" />}
          label="Team Morale"
          value="87%"
          change="+12% improvement"
          color="#64B5F6"
        />
      </div>

      {/* Active Team Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl text-foreground">Your Active Team</h2>
          <Button variant="ghost" className="text-[var(--accent-primary)] hover:text-[var(--accent-dark)] hover:bg-muted">
            View All →
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockAgents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl text-foreground mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <ActivityItem 
            avatar="👩‍💼"
            name="Sarah Chen"
            action="completed the PRD for E-commerce Platform"
            time="2 hours ago"
          />
          <ActivityItem 
            avatar="👨‍💻"
            name="Marcus Dev"
            action="pushed new commit to project repository"
            time="3 hours ago"
          />
          <ActivityItem 
            avatar="🔍"
            name="Alex QA"
            action="started training: Advanced Testing Techniques"
            time="5 hours ago"
          />
          <ActivityItem 
            avatar="👩‍🎨"
            name="Luna Design"
            action="sent you a friendship message"
            time="6 hours ago"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, change, color }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  change: string; 
  color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 rounded-lg" style={{ backgroundColor: color + '20' }}>
          <div style={{ color }}>{icon}</div>
        </div>
        <TrendingUp className="w-4 h-4 text-green-500" />
      </div>
      <div className="text-2xl text-foreground mb-1">{value}</div>
      <div className="text-sm text-muted-foreground mb-1">{label}</div>
      <div className="text-xs text-green-500">{change}</div>
    </div>
  );
}

function ActivityItem({ avatar, name, action, time }: {
  avatar: string;
  name: string;
  action: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-all">
      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-xl border border-[var(--accent-darker)]">
        {avatar}
      </div>
      <div className="flex-1">
        <p className="text-sm text-foreground">
          <span className="text-[var(--accent-primary)]">{name}</span> {action}
        </p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  );
}