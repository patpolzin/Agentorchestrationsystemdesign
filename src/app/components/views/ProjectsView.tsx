import { ProjectCard } from '../ProjectCard';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, GitBranch } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

const mockProjects = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Build a fully functional e-commerce platform with payment integration',
    status: 'in-progress' as const,
    progress: 65,
    deadline: 'Jan 20, 2026',
    assignedAgents: 5,
    repository: 'github.com/user/ecommerce',
    phase: 'Development'
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Complete redesign of the mobile application with new brand guidelines',
    status: 'qa' as const,
    progress: 90,
    deadline: 'Jan 12, 2026',
    assignedAgents: 3,
    repository: 'github.com/user/mobile-app',
    phase: 'QA Testing'
  },
  {
    id: '3',
    name: 'Marketing Campaign',
    description: 'Q1 2026 marketing campaign strategy and content creation',
    status: 'planning' as const,
    progress: 25,
    deadline: 'Feb 1, 2026',
    assignedAgents: 2,
    repository: 'github.com/user/marketing',
    phase: 'Planning'
  },
  {
    id: '4',
    name: 'Data Analytics Dashboard',
    description: 'Real-time analytics dashboard for business intelligence',
    status: 'completed' as const,
    progress: 100,
    deadline: 'Jan 5, 2026',
    assignedAgents: 4,
    repository: 'github.com/user/analytics',
    phase: 'Deployed'
  },
  {
    id: '5',
    name: 'API Integration',
    description: 'Integrate third-party APIs for extended functionality',
    status: 'delayed' as const,
    progress: 45,
    deadline: 'Jan 10, 2026',
    assignedAgents: 2,
    repository: 'github.com/user/api-integration',
    phase: 'Blocked'
  }
];

export function ProjectsView() {
  const activeProjects = mockProjects.filter(p => p.status === 'in-progress' || p.status === 'planning');
  const qaProjects = mockProjects.filter(p => p.status === 'qa');
  const completedProjects = mockProjects.filter(p => p.status === 'completed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-foreground mb-2">Projects</h1>
          <p className="text-muted-foreground">Track and manage your agent projects</p>
        </div>
        <Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search projects..." 
          className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="all" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            All Projects ({mockProjects.length})
          </TabsTrigger>
          <TabsTrigger value="active" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            Active ({activeProjects.length})
          </TabsTrigger>
          <TabsTrigger value="qa" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            QA Buffer ({qaProjects.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            Completed ({completedProjects.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {mockProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="qa" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {qaProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {completedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* GitHub Integration Card */}
      <div className="bg-gradient-to-r from-[var(--accent-darker)] to-[var(--accent-dark)] rounded-lg p-6 border border-[var(--accent-primary)]">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-card rounded-lg">
              <GitBranch className="w-6 h-6 text-[var(--accent-primary)]" />
            </div>
            <div>
              <h3 className="text-lg text-primary-foreground mb-1">GitHub Integration Active</h3>
              <p className="text-sm text-primary-foreground opacity-90">
                Your agents can now commit, push, and create pull requests directly to your repositories
              </p>
            </div>
          </div>
          <Button variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-[var(--accent-darker)]">
            Manage
          </Button>
        </div>
      </div>
    </div>
  );
}