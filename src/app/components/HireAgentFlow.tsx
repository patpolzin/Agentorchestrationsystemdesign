import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft, Check, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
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

interface Role {
  id: string;
  name: string;
  icon: string;
  iconImage?: string;
  description: string;
  skills: string[];
  hired?: boolean;
}

const roles: Role[] = [
  {
    id: 'ceo',
    name: 'CEO',
    icon: '📊',
    iconImage: ceoIcon,
    description: 'Strategic leadership...',
    skills: ['Leadership', 'Strategy', 'Vision'],
  },
  {
    id: 'cto',
    name: 'CTO',
    icon: '💻',
    iconImage: ctoIcon,
    description: 'Technical...',
    skills: ['Architecture', 'Tech Stack', 'Innovation'],
  },
  {
    id: 'developer',
    name: 'DEVELOPER',
    icon: '⚙️',
    iconImage: developerIcon,
    description: 'Code...',
    skills: ['React', 'Node.js', 'TypeScript'],
    hired: true,
  },
  {
    id: 'designer',
    name: 'DESIGNER',
    icon: '🎨',
    iconImage: designerIcon,
    description: 'UI/UX design and...',
    skills: ['Figma', 'UI Design', 'Prototyping'],
    hired: true,
  },
  {
    id: 'marketer',
    name: 'MARKETER',
    icon: '📢',
    iconImage: marketerIcon,
    description: 'Marketing...',
    skills: ['Content Strategy', 'Social Media', 'Analytics'],
  },
  {
    id: 'sales',
    name: 'SALES',
    icon: '💼',
    iconImage: salesIcon,
    description: 'Customer acquisiti...',
    skills: ['Negotiation', 'CRM', 'Pipeline'],
  },
  {
    id: 'support',
    name: 'SUPPORT',
    icon: '💬',
    iconImage: supportIcon,
    description: 'Customer success...',
    skills: ['Communication', 'Empathy', 'Problem-solving'],
  },
  {
    id: 'analyst',
    name: 'ANALYST',
    icon: '📊',
    iconImage: analystIcon,
    description: 'Data analysis and...',
    skills: ['SQL', 'Python', 'Data Viz'],
  },
  {
    id: 'hr',
    name: 'HR',
    icon: '👥',
    iconImage: hrIcon,
    description: 'Team culture and...',
    skills: ['Recruiting', 'Culture', 'People Ops'],
  },
  {
    id: 'finance',
    name: 'FINANCE',
    icon: '💰',
    iconImage: financeIcon,
    description: 'Financial planning...',
    skills: ['Budgeting', 'Forecasting', 'Reporting'],
  },
];

interface AvatarCustomization {
  gender?: 'male' | 'female';
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  clothingStyle: string;
  clothingColor: string;
  background: string;
}

interface HireAgentFlowProps {
  onComplete?: (agentData: any) => void;
  onCancel?: () => void;
}

export function HireAgentFlow({ onComplete, onCancel }: HireAgentFlowProps) {
  const { accentColor } = useTheme();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [agentName, setAgentName] = useState('');
  const [aiModel, setAiModel] = useState('hermes-3');
  const [showAvatarCustomizer, setShowAvatarCustomizer] = useState(false);
  const [customHairColor, setCustomHairColor] = useState('');
  
  const [avatarCustomization, setAvatarCustomization] = useState<AvatarCustomization>({
    gender: undefined,
    skinTone: '#D4A076',
    hairStyle: 'short-straight',
    hairColor: '#4A2511',
    clothingStyle: 'professional',
    clothingColor: '#6B7280',
    background: 'accent',
  });
  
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

  const handleRoleSelect = (role: Role) => {
    if (!role.hired) {
      setSelectedRole(role);
      setAgentName(generateRandomName());
      setStep(2);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
      setSelectedRole(null);
    } else {
      onCancel?.();
    }
  };

  const handleHire = () => {
    if (selectedRole) {
      onComplete?.({
        role: selectedRole,
        name: agentName,
        aiModel,
        avatar: avatarCustomization,
      });
    }
  };

  const generateRandomName = () => {
    const firstNames = ['Jordan', 'Alex', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Blake'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
    return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
  };

  const skinTones = [
    { value: '#FFD7BA', name: 'Fair' },
    { value: '#E8B4A0', name: 'Light' },
    { value: '#D4A076', name: 'Medium' },
    { value: '#C68642', name: 'Tan' },
    { value: '#8D5524', name: 'Brown' },
    { value: '#5C3317', name: 'Deep' },
  ];

  const hairColors = [
    { value: '#1A1A1A', name: 'Black' },
    { value: '#4A2511', name: 'Brown' },
    { value: '#C4A270', name: 'Blonde' },
    { value: '#722F37', name: 'Auburn' },
    { value: '#C23B22', name: 'Red' },
    { value: '#E8E8E8', name: 'White' },
  ];

  const clothingColors = [
    { value: '#1A1A1A', name: 'Black' },
    { value: '#6B7280', name: 'Gray' },
    { value: '#1E3A8A', name: 'Navy' },
    { value: '#FFFFFF', name: 'White' },
    { value: '#DC2626', name: 'Red' },
    { value: '#16A34A', name: 'Green' },
    { value: '#2563EB', name: 'Blue' },
    { value: '#9333EA', name: 'Purple' },
    { value: '#EA580C', name: 'Orange' },
    { value: '#CA8A04', name: 'Gold' },
  ];

  const clothingStyles = [
    { value: 'professional', name: 'Professional', description: 'Blazer' },
    { value: 'business-casual', name: 'Business Casual', description: 'Button-up' },
    { value: 'casual', name: 'Casual', description: 'T-shirt' },
    { value: 'comfortable', name: 'Comfortable', description: 'Hoodie' },
    { value: 'sporty', name: 'Sporty', description: 'Athletic wear' },
    { value: 'creative', name: 'Creative', description: 'Designer piece' },
  ];

  const ColorPicker = ({ 
    colors, 
    selected, 
    onChange 
  }: { 
    colors: Array<{ value: string; name: string }>; 
    selected: string; 
    onChange: (value: string) => void;
  }) => (
    <div className="flex gap-2">
      {colors.map((color) => (
        <button
          key={color.value}
          onClick={() => onChange(color.value)}
          className={`
            w-8 h-8 rounded-lg transition-all
            ${selected === color.value ? 'ring-2 ring-[var(--accent-primary)] ring-offset-2 ring-offset-background scale-110' : 'hover:scale-105'}
          `}
          style={{ 
            backgroundColor: color.value,
            border: color.value === '#FFFFFF' ? '1px solid var(--border)' : 'none'
          }}
          title={color.name}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={handleBack}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h2 className="text-3xl text-foreground">Hire a New Agent</h2>
          <p className="text-muted-foreground mt-1">Choose a role and customize your new team member.</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center transition-all
            ${step >= 1 ? 'bg-[var(--accent-primary)] text-white' : 'bg-muted text-muted-foreground'}
          `}>
            {step > 1 ? <Check className="w-5 h-5" /> : '1'}
          </div>
          <span className={step >= 1 ? 'text-[var(--accent-primary)] font-medium' : 'text-muted-foreground'}>
            Select Role
          </span>
        </div>
        
        <div className="flex-1 h-0.5 bg-border" />
        
        <div className="flex items-center gap-3">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center transition-all
            ${step >= 2 ? 'bg-[var(--accent-primary)] text-white' : 'bg-muted text-muted-foreground'}
          `}>
            2
          </div>
          <span className={step >= 2 ? 'text-[var(--accent-primary)] font-medium' : 'text-muted-foreground'}>
            Customize
          </span>
        </div>
      </div>

      {/* Step 1: Select Role */}
      {step === 1 && (
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">Select a Role</h3>
            <p className="text-sm text-muted-foreground">
              Each role comes with a unique personality, skills, and recommended AI models.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role)}
                disabled={role.hired}
                className={`
                  relative p-6 rounded-xl border-2 transition-all
                  ${role.hired 
                    ? 'border-border bg-muted/50 cursor-not-allowed opacity-60' 
                    : 'border-border hover:border-[var(--accent-primary)] hover:shadow-lg cursor-pointer'
                  }
                `}
              >
                {role.hired && (
                  <div className="absolute top-2 right-2 bg-[var(--accent-primary)] text-white text-xs px-2 py-1 rounded">
                    Hired
                  </div>
                )}
                <div className="text-4xl mb-3 bg-[var(--accent-primary)]/10 w-20 h-20 rounded-xl flex items-center justify-center mx-auto p-3">
                  {role.iconImage ? <img src={role.iconImage} alt={role.name} className="w-full h-full object-contain" style={{ filter: getIconFilter() }} /> : <span className="text-3xl">{role.icon}</span>}
                </div>
                <div className="text-sm font-semibold text-foreground mb-1">{role.name}</div>
                <div className="text-xs text-muted-foreground">{role.description}</div>
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Button 
              onClick={() => selectedRole && setStep(2)}
              disabled={!selectedRole}
              className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-white"
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Customize */}
      {step === 2 && selectedRole && (
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">Customize Your Agent</h3>
            <p className="text-sm text-muted-foreground">
              Give your {selectedRole.name.toLowerCase()} a name and choose their AI model.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-6">
              {/* Agent Name */}
              <div>
                <Label htmlFor="agent-name" className="text-foreground mb-2 block">Agent Name</Label>
                <Input
                  id="agent-name"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="bg-background border-border text-foreground"
                  placeholder="Enter agent name"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Suggested: {generateRandomName()}
                </p>
              </div>

              {/* AI Model */}
              <div>
                <Label className="text-foreground mb-2 block flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI Model
                </Label>
                <Select value={aiModel} onValueChange={setAiModel}>
                  <SelectTrigger className="bg-background border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hermes-3">Hermes 3 (4058) - Morpheus</SelectItem>
                    <SelectItem value="gpt-4">GPT-4 - OpenAI</SelectItem>
                    <SelectItem value="claude-3">Claude 3 - Anthropic</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  Models are recommended based on the agent's role. You can change this later.
                </p>
              </div>

              {/* Starting Skills */}
              <div>
                <Label className="text-foreground mb-3 block">Starting Skills</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.skills.map((skill, index) => (
                    <Badge 
                      key={index}
                      className="bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                    >
                      {skill} Lv.1
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Avatar Customization Toggle */}
              <div className="border border-border rounded-lg p-4">
                <button
                  onClick={() => setShowAvatarCustomizer(!showAvatarCustomizer)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
                    <span className="text-sm font-medium text-foreground">Customize Profile Picture</span>
                  </div>
                  {showAvatarCustomizer ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>

                {showAvatarCustomizer && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4">
                    {/* Gender Selection */}
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Gender</Label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setAvatarCustomization({ ...avatarCustomization, gender: 'male' })}
                          className={`
                            flex-1 p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2
                            ${avatarCustomization.gender === 'male' 
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                              : 'border-border hover:border-[var(--accent-primary)]/50'
                            }
                          `}
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="10" cy="14" r="5"/>
                            <line x1="19" y1="5" x2="13.5" y2="10.5"/>
                            <line x1="19" y1="5" x2="14" y2="5"/>
                            <line x1="19" y1="5" x2="19" y2="10"/>
                          </svg>
                          <span className="text-sm">Male</span>
                        </button>
                        <button
                          onClick={() => setAvatarCustomization({ ...avatarCustomization, gender: 'female' })}
                          className={`
                            flex-1 p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2
                            ${avatarCustomization.gender === 'female' 
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                              : 'border-border hover:border-[var(--accent-primary)]/50'
                            }
                          `}
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="10" r="5"/>
                            <line x1="12" y1="15" x2="12" y2="21"/>
                            <line x1="9" y1="18" x2="15" y2="18"/>
                          </svg>
                          <span className="text-sm">Female</span>
                        </button>
                        <button
                          onClick={() => setAvatarCustomization({ ...avatarCustomization, gender: undefined })}
                          className={`
                            w-12 p-3 rounded-lg border-2 transition-all flex items-center justify-center
                            ${!avatarCustomization.gender 
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                              : 'border-border hover:border-[var(--accent-primary)]/50'
                            }
                          `}
                          title="No preference"
                        >
                          <span className="text-sm">—</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Skin Tone</Label>
                      <ColorPicker
                        colors={skinTones}
                        selected={avatarCustomization.skinTone}
                        onChange={(value) => setAvatarCustomization({ ...avatarCustomization, skinTone: value })}
                      />
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Hair Color</Label>
                      <div className="flex gap-2 items-center">
                        <ColorPicker
                          colors={hairColors}
                          selected={customHairColor || avatarCustomization.hairColor}
                          onChange={(value) => {
                            setCustomHairColor('');
                            setAvatarCustomization({ ...avatarCustomization, hairColor: value });
                          }}
                        />
                        <div className="flex-1 flex items-center gap-2">
                          <input
                            type="color"
                            value={customHairColor || avatarCustomization.hairColor}
                            onChange={(e) => {
                              setCustomHairColor(e.target.value);
                              setAvatarCustomization({ ...avatarCustomization, hairColor: e.target.value });
                            }}
                            className="w-10 h-8 rounded cursor-pointer border border-border"
                            title="Custom color"
                          />
                          <span className="text-xs text-muted-foreground">Custom</span>
                        </div>
                      </div>
                    </div>

                    {/* Style Selector */}
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Style</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {clothingStyles.map((style) => (
                          <button
                            key={style.value}
                            onClick={() => setAvatarCustomization({ ...avatarCustomization, clothingStyle: style.value })}
                            className={`
                              p-2 rounded-lg border-2 transition-all text-left
                              ${avatarCustomization.clothingStyle === style.value 
                                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                                : 'border-border hover:border-[var(--accent-primary)]/50'
                              }
                            `}
                          >
                            <div className="text-xs font-medium text-foreground">{style.name}</div>
                            <div className="text-xs text-muted-foreground">{style.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 block">Clothing Color</Label>
                      <div className="flex gap-2 flex-wrap">
                        {clothingColors.map((color) => (
                          <button
                            key={color.value}
                            onClick={() => setAvatarCustomization({ ...avatarCustomization, clothingColor: color.value })}
                            className={`
                              w-8 h-8 rounded-lg transition-all
                              ${avatarCustomization.clothingColor === color.value ? 'ring-2 ring-[var(--accent-primary)] ring-offset-2 ring-offset-background scale-110' : 'hover:scale-105'}
                            `}
                            style={{ 
                              backgroundColor: color.value,
                              border: color.value === '#FFFFFF' ? '1px solid var(--border)' : 'none'
                            }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground italic">
                      Character will be generated based on your selections
                    </p>
                  </div>
                )}
              </div>

              {/* Personality Preview */}
              <div>
                <Label className="text-foreground mb-2 block">Personality Preview</Label>
                <div className="bg-muted/50 rounded-lg p-4 italic text-sm text-muted-foreground">
                  "Hey there! Ready to amplify our message!"
                </div>
              </div>
            </div>

            {/* Right Column - Preview Card */}
            <div>
              <div 
                className="rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[400px] border-4 border-background shadow-2xl"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <div className="w-28 h-28 rounded-2xl bg-white/20 flex items-center justify-center mb-6 backdrop-blur-sm p-5">
                  {selectedRole.iconImage ? (
                    <img src={selectedRole.iconImage} alt={selectedRole.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-5xl">{selectedRole.icon}</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{agentName || 'Your Agent'}</h3>
                <p className="text-white/90 mb-6">{selectedRole.name}</p>
                <div className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg font-bold mb-4">
                  Level 1
                </div>
                <p className="text-white/80 text-sm">Ready to join your team!</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-between">
            <Button 
              onClick={handleBack}
              variant="outline"
              className="border-border text-foreground hover:bg-muted"
            >
              Back
            </Button>
            <Button 
              onClick={handleHire}
              className="bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-white"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Hire {agentName || 'Agent'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}