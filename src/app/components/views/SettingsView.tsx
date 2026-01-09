import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { User, Bell, Palette, Key, Github, Database } from 'lucide-react';
import { useTheme } from '../ThemeProvider';

export function SettingsView() {
  const { theme, accentColor, setTheme, setAccentColor } = useTheme();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and application preferences</p>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-card border border-border mb-6">
          <TabsTrigger value="profile" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="appearance" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            <Palette className="w-4 h-4 mr-2" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="api" className="data-[state=active]:bg-[var(--accent-primary)] data-[state=active]:text-primary-foreground">
            <Key className="w-4 h-4 mr-2" />
            API Access
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl text-foreground mb-6">Profile Information</h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-muted-foreground">Company Name</Label>
                  <Input 
                    defaultValue="My Startup Inc."
                    className="bg-input border-border text-foreground mt-2"
                  />
                </div>
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <Input 
                    defaultValue="boss@mystartup.com"
                    className="bg-input border-border text-foreground mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">First Name</Label>
                    <Input 
                      defaultValue="Alex"
                      className="bg-input border-border text-foreground mt-2"
                    />
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Last Name</Label>
                    <Input 
                      defaultValue="Johnson"
                      className="bg-input border-border text-foreground mt-2"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-primary-foreground">
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl text-foreground mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                <SettingToggle
                  title="Agent Messages"
                  description="Get notified when agents send you messages"
                  defaultChecked={true}
                />
                <SettingToggle
                  title="Project Updates"
                  description="Receive updates when projects reach key milestones"
                  defaultChecked={true}
                />
                <SettingToggle
                  title="Training Complete"
                  description="Get notified when agent training is complete"
                  defaultChecked={true}
                />
                <SettingToggle
                  title="Critical Decisions"
                  description="Urgent notifications for decisions that need your sign-off"
                  defaultChecked={true}
                />
                <SettingToggle
                  title="Friendship Messages"
                  description="Receive non-work related messages from agents"
                  defaultChecked={false}
                />
                <SettingToggle
                  title="Daily Digest"
                  description="Get a summary of your team's activity each day"
                  defaultChecked={true}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl text-foreground mb-6">Appearance</h2>
              <div className="space-y-6">
                <div>
                  <Label className="text-foreground mb-3 block">Theme</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <ThemeOption 
                      name="Dark" 
                      selected={theme === 'dark'} 
                      onClick={() => setTheme('dark')}
                    />
                    <ThemeOption 
                      name="Light" 
                      selected={theme === 'light'}
                      onClick={() => setTheme('light')}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-foreground mb-3 block">Accent Color</Label>
                  <div className="flex gap-3">
                    <ColorOption 
                      name="burgundy"
                      color="#D95A8D" 
                      selected={accentColor === 'burgundy'} 
                      onClick={() => setAccentColor('burgundy')}
                    />
                    <ColorOption 
                      name="blue"
                      color="#64B5F6" 
                      selected={accentColor === 'blue'}
                      onClick={() => setAccentColor('blue')}
                    />
                    <ColorOption 
                      name="green"
                      color="#34D399" 
                      selected={accentColor === 'green'}
                      onClick={() => setAccentColor('green')}
                    />
                    <ColorOption 
                      name="orange"
                      color="#FFB74D" 
                      selected={accentColor === 'orange'}
                      onClick={() => setAccentColor('orange')}
                    />
                    <ColorOption 
                      name="purple"
                      color="#BA68C8" 
                      selected={accentColor === 'purple'}
                      onClick={() => setAccentColor('purple')}
                    />
                  </div>
                </div>
                <SettingToggle
                  title="Arcade Mode"
                  description="Enable retro gaming visual effects and animations"
                  defaultChecked={true}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* API Access Tab */}
        <TabsContent value="api">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl text-foreground mb-2">API Management</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Configure which APIs your agents can access for each team
              </p>

              <div className="space-y-6">
                {/* GitHub Integration */}
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Github className="w-5 h-5 text-[var(--accent-primary)]" />
                      </div>
                      <div>
                        <h3 className="text-foreground mb-1">GitHub</h3>
                        <p className="text-sm text-muted-foreground">Repository management and code deployment</p>
                      </div>
                    </div>
                    <Switch defaultChecked={true} />
                  </div>
                  <div className="pl-12 space-y-2">
                    <APICheckbox label="Dev Team" defaultChecked={true} />
                    <APICheckbox label="QA Team" defaultChecked={true} />
                    <APICheckbox label="Product Team" defaultChecked={false} />
                  </div>
                </div>

                {/* Other APIs */}
                <APICard
                  icon={<Database className="w-5 h-5 text-[var(--accent-primary)]" />}
                  name="Database Access"
                  description="Direct database queries and management"
                  teams={['Dev Team', 'Data Team']}
                />
                <APICard
                  icon={<Key className="w-5 h-5 text-[var(--accent-primary)]" />}
                  name="OpenAI API"
                  description="Access to GPT models for advanced capabilities"
                  teams={['All Teams']}
                />
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SettingToggle({ title, description, defaultChecked }: {
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <h3 className="text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function ThemeOption({ name, selected, onClick }: { 
  name: string; 
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-lg border-2 transition-all ${
        selected
          ? 'border-[var(--accent-primary)] bg-muted'
          : 'border-border bg-muted hover:border-muted-foreground'
      }`}
    >
      <div className="text-foreground">{name}</div>
    </button>
  );
}

function ColorOption({ name, color, selected, onClick }: { 
  name: string;
  color: string; 
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-12 h-12 rounded-lg border-2 transition-all ${
        selected ? 'border-foreground scale-110' : 'border-border hover:scale-105'
      }`}
      style={{ backgroundColor: color }}
      title={name}
    />
  );
}

function APICheckbox({ label, defaultChecked }: { label: string; defaultChecked: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="w-4 h-4 rounded border-border bg-muted"
      />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

function APICard({ icon, name, description, teams }: {
  icon: React.ReactNode;
  name: string;
  description: string;
  teams: string[];
}) {
  return (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-muted rounded-lg">
            {icon}
          </div>
          <div>
            <h3 className="text-foreground mb-1">{name}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <Switch defaultChecked={true} />
      </div>
      <div className="pl-12 space-y-2">
        {teams.map((team, index) => (
          <APICheckbox key={index} label={team} defaultChecked={true} />
        ))}
      </div>
    </div>
  );
}