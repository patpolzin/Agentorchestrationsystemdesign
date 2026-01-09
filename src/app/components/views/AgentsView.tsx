import { AgentCard } from '../AgentCard';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, Filter } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { HireAgentFlow } from '../HireAgentFlow';
import { useState } from 'react';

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
  },
  {
    id: '5',
    name: 'Jamie Marketing',
    role: 'Marketing Lead',
    status: 'active' as const,
    level: 11,
    experience: 70,
    morale: 88,
    skills: ['Content', 'SEO', 'Analytics'],
    avatar: '📢'
  },
  {
    id: '6',
    name: 'Taylor Data',
    role: 'Data Analyst',
    status: 'idle' as const,
    level: 9,
    experience: 55,
    morale: 75,
    skills: ['Python', 'SQL', 'Analytics'],
    avatar: '📊'
  }
];

export function AgentsView() {
  const activeAgents = mockAgents.filter(a => a.status === 'active');
  const idleAgents = mockAgents.filter(a => a.status === 'idle');
  const trainingAgents = mockAgents.filter(a => a.status === 'training');

  const [showHireFlow, setShowHireFlow] = useState(false);

  // If showing hire flow, render that instead
  if (showHireFlow) {
    return (
      <HireAgentFlow
        onComplete={(agentData) => {
          console.log('New agent hired:', agentData);
          setShowHireFlow(false);
        }}
        onCancel={() => setShowHireFlow(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Your Team</h1>
          <p className="text-muted-foreground">Manage your AI workforce</p>
        </div>
        <Button 
          onClick={() => setShowHireFlow(true)}
          className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Hire New Agent
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search agents by name, role, or skills..." 
            className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <Button variant="outline" className="border-border text-[var(--accent-primary)] hover:bg-muted">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="all" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            All Agents ({mockAgents.length})
          </TabsTrigger>
          <TabsTrigger value="active" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            Active ({activeAgents.length})
          </TabsTrigger>
          <TabsTrigger value="idle" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            Idle ({idleAgents.length})
          </TabsTrigger>
          <TabsTrigger value="training" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            Training ({trainingAgents.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="idle" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {idleAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="training" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trainingAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="text-sm text-muted-foreground mb-2">Average Level</h3>
          <div className="text-3xl text-foreground">10.8</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="text-sm text-muted-foreground mb-2">Team Morale</h3>
          <div className="text-3xl text-foreground">84.7%</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="text-sm text-muted-foreground mb-2">Total Skills</h3>
          <div className="text-3xl text-foreground">42</div>
        </div>
      </div>
    </div>
  );
}