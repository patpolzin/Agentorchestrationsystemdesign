import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { GraduationCap, Zap, Clock, TrendingUp } from 'lucide-react';

const trainingPrograms = [
  {
    id: '1',
    name: 'Advanced React Patterns',
    category: 'Development',
    duration: '2 days',
    level: 'Advanced',
    description: 'Master advanced React patterns including custom hooks, context, and performance optimization',
    enrolled: 2,
    icon: '⚛️',
    cost: 500
  },
  {
    id: '2',
    name: 'AI Prompt Engineering',
    category: 'General',
    duration: '1 day',
    level: 'Intermediate',
    description: 'Learn to craft effective prompts for AI systems to maximize productivity',
    enrolled: 0,
    icon: '🤖',
    cost: 300
  },
  {
    id: '3',
    name: 'Brand Strategy Mastery',
    category: 'Marketing',
    duration: '3 days',
    level: 'Advanced',
    description: 'Comprehensive training on brand strategy, positioning, and market analysis',
    enrolled: 1,
    icon: '📱',
    cost: 600
  },
  {
    id: '4',
    name: 'Test Automation',
    category: 'QA',
    duration: '2 days',
    level: 'Intermediate',
    description: 'Automated testing frameworks and CI/CD integration',
    enrolled: 1,
    icon: '🧪',
    cost: 400
  },
  {
    id: '5',
    name: 'Data Visualization',
    category: 'Analytics',
    duration: '1 day',
    level: 'Beginner',
    description: 'Create compelling data visualizations and interactive dashboards',
    enrolled: 0,
    icon: '📊',
    cost: 350
  },
  {
    id: '6',
    name: 'Leadership & Management',
    category: 'General',
    duration: '2 days',
    level: 'Advanced',
    description: 'Develop leadership skills and team management capabilities',
    enrolled: 0,
    icon: '👥',
    cost: 550
  }
];

const activeTraining = [
  {
    agentName: 'Alex QA',
    avatar: '🔍',
    course: 'Test Automation',
    progress: 65,
    timeRemaining: '8 hours'
  },
  {
    agentName: 'Jamie Marketing',
    avatar: '📢',
    course: 'Brand Strategy Mastery',
    progress: 40,
    timeRemaining: '1.5 days'
  }
];

export function TrainingView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Training</h1>
          <p className="text-muted-foreground">Upgrade your agents' skills and capabilities</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-card border border-border rounded-lg">
            <span className="text-sm text-muted-foreground">Training Credits:</span>
            <span className="text-lg text-[var(--accent-primary)] ml-2">2,500</span>
          </div>
          <Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
            Buy Credits
          </Button>
        </div>
      </div>

      {/* Active Training */}
      {activeTraining.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[var(--accent-primary)]" />
            Currently Training ({activeTraining.length})
          </h2>
          <div className="space-y-4">
            {activeTraining.map((training, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center text-2xl border border-[var(--accent-darker)]">
                  {training.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-foreground">{training.agentName}</h3>
                      <p className="text-sm text-muted-foreground">{training.course}</p>
                    </div>
                    <Badge variant="outline" className="border-[var(--accent-primary)] text-[var(--accent-primary)]">
                      {training.timeRemaining} remaining
                    </Badge>
                  </div>
                  <Progress value={training.progress} className="h-2 bg-card" />
                  <div className="text-xs text-muted-foreground mt-1">{training.progress}% complete</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Training Programs Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl text-foreground">Available Programs</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-border text-[var(--accent-primary)] hover:bg-muted">
              All
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted hover:text-foreground">
              Development
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted hover:text-foreground">
              Marketing
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted hover:text-foreground">
              QA
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainingPrograms.map((program) => (
            <TrainingCard key={program.id} program={program} />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5 text-[var(--accent-primary)]" />
            <h3 className="text-sm text-muted-foreground">Completed</h3>
          </div>
          <div className="text-2xl text-foreground">18</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <h3 className="text-sm text-muted-foreground">Skills Unlocked</h3>
          </div>
          <div className="text-2xl text-foreground">42</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <h3 className="text-sm text-muted-foreground">Avg. Performance</h3>
          </div>
          <div className="text-2xl text-foreground">+24%</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm text-muted-foreground">Training Hours</h3>
          </div>
          <div className="text-2xl text-foreground">156</div>
        </div>
      </div>
    </div>
  );
}

function TrainingCard({ program }: { program: typeof trainingPrograms[0] }) {
  const levelColors: Record<string, string> = {
    'Beginner': 'border-green-500 text-green-500',
    'Intermediate': 'border-yellow-500 text-yellow-500',
    'Advanced': 'border-red-500 text-red-500'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-5 hover:border-[var(--accent-primary)] transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-2xl border border-[var(--accent-darker)]">
          {program.icon}
        </div>
        <Badge variant="outline" className={`${levelColors[program.level]}`}>
          {program.level}
        </Badge>
      </div>

      <h3 className="text-lg text-foreground mb-2">{program.name}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{program.description}</p>

      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{program.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <GraduationCap className="w-3 h-3" />
          <span>{program.category}</span>
        </div>
      </div>

      {program.enrolled > 0 && (
        <div className="mb-3 text-xs text-[var(--accent-primary)]">
          {program.enrolled} agent{program.enrolled > 1 ? 's' : ''} enrolled
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-[var(--accent-primary)]">
          <span className="text-lg">{program.cost}</span>
          <span className="text-xs ml-1">credits</span>
        </div>
        <Button size="sm" className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
          Enroll Agent
        </Button>
      </div>
    </div>
  );
}