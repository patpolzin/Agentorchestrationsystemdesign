import { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Wand2, Download, Save } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface CharacterTraits {
  gender: 'male' | 'female' | 'non-binary';
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  clothingType: string;
  clothingColor: string;
  background: string;
}

interface CharacterCreatorProps {
  onSave?: (traits: CharacterTraits, imageUrl?: string) => void;
  onCancel?: () => void;
  initialTraits?: Partial<CharacterTraits>;
}

const skinTones = [
  { name: 'Fair', value: '#FFD7BA', rgb: 'rgb(255, 215, 186)' },
  { name: 'Light', value: '#E8B4A0', rgb: 'rgb(232, 180, 160)' },
  { name: 'Medium', value: '#D4A076', rgb: 'rgb(212, 160, 118)' },
  { name: 'Tan', value: '#C68642', rgb: 'rgb(198, 134, 66)' },
  { name: 'Brown', value: '#8D5524', rgb: 'rgb(141, 85, 36)' },
  { name: 'Deep', value: '#5C3317', rgb: 'rgb(92, 51, 23)' },
];

const hairStyles = [
  { name: 'Short Straight', value: 'short-straight' },
  { name: 'Short Curly', value: 'short-curly' },
  { name: 'Medium Wavy', value: 'medium-wavy' },
  { name: 'Long Straight', value: 'long-straight' },
  { name: 'Bob Cut', value: 'bob' },
  { name: 'Pixie', value: 'pixie' },
  { name: 'Buzz Cut', value: 'buzz' },
  { name: 'Afro', value: 'afro' },
];

const hairColors = [
  { name: 'Black', value: '#1A1A1A', rgb: 'rgb(26, 26, 26)' },
  { name: 'Brown', value: '#4A2511', rgb: 'rgb(74, 37, 17)' },
  { name: 'Blonde', value: '#C4A270', rgb: 'rgb(196, 162, 112)' },
  { name: 'Pink', value: '#E0B0D5', rgb: 'rgb(224, 176, 213)' },
  { name: 'White', value: '#E8E8E8', rgb: 'rgb(232, 232, 232)' },
  { name: 'Auburn', value: '#722F37', rgb: 'rgb(114, 47, 55)' },
  { name: 'Red', value: '#C23B22', rgb: 'rgb(194, 59, 34)' },
  { name: 'Blue', value: '#4A90E2', rgb: 'rgb(74, 144, 226)' },
];

const clothingTypes = [
  { name: 'T-Shirt', value: 't-shirt' },
  { name: 'Blazer', value: 'blazer' },
  { name: 'Hoodie', value: 'hoodie' },
  { name: 'Button-Up', value: 'button-up' },
  { name: 'Sweater', value: 'sweater' },
  { name: 'Polo', value: 'polo' },
];

const clothingColors = [
  { name: 'Black', value: '#1A1A1A', rgb: 'rgb(26, 26, 26)' },
  { name: 'White', value: '#FFFFFF', rgb: 'rgb(255, 255, 255)' },
  { name: 'Gray', value: '#6B7280', rgb: 'rgb(107, 114, 128)' },
  { name: 'Navy', value: '#1E3A8A', rgb: 'rgb(30, 58, 138)' },
  { name: 'Red', value: '#DC2626', rgb: 'rgb(220, 38, 38)' },
  { name: 'Green', value: '#16A34A', rgb: 'rgb(22, 163, 74)' },
  { name: 'Blue', value: '#2563EB', rgb: 'rgb(37, 99, 235)' },
  { name: 'Purple', value: '#9333EA', rgb: 'rgb(147, 51, 234)' },
];

const backgrounds = [
  { name: 'Primary Accent', value: 'accent', rgb: 'var(--accent-primary)' },
  { name: 'Secondary', value: '#34D399', rgb: 'rgb(52, 211, 153)' },
  { name: 'Neutral', value: '#6B7280', rgb: 'rgb(107, 114, 128)' },
  { name: 'White', value: '#FFFFFF', rgb: 'rgb(255, 255, 255)' },
  { name: 'Dark', value: '#374151', rgb: 'rgb(55, 65, 81)' },
];

export function CharacterCreator({ onSave, onCancel, initialTraits }: CharacterCreatorProps) {
  const { theme } = useTheme();
  const [traits, setTraits] = useState<CharacterTraits>({
    gender: initialTraits?.gender || 'female',
    skinTone: initialTraits?.skinTone || skinTones[2].value,
    hairStyle: initialTraits?.hairStyle || hairStyles[0].value,
    hairColor: initialTraits?.hairColor || hairColors[1].value,
    clothingType: initialTraits?.clothingType || clothingTypes[0].value,
    clothingColor: initialTraits?.clothingColor || clothingColors[0].value,
    background: initialTraits?.background || backgrounds[0].value,
  });

  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = () => {
    // In a real implementation, this would call an API to generate the character
    // For now, we'll simulate it with a placeholder
    setGeneratedImage('generated');
  };

  const handleSave = () => {
    if (onSave) {
      onSave(traits, generatedImage || undefined);
    }
  };

  const ColorButton = ({ 
    color, 
    selected, 
    onClick, 
    name,
    rgb 
  }: { 
    color: string; 
    selected: boolean; 
    onClick: () => void;
    name: string;
    rgb: string;
  }) => (
    <button
      onClick={onClick}
      className={`
        w-12 h-12 rounded-lg transition-all relative
        ${selected ? 'ring-2 ring-[var(--accent-primary)] ring-offset-2 ring-offset-background scale-110' : 'hover:scale-105'}
      `}
      style={{ 
        backgroundColor: color === 'accent' ? rgb : color,
        border: color === '#FFFFFF' ? '1px solid var(--border)' : 'none'
      }}
      title={name}
    >
      {selected && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
        </div>
      )}
    </button>
  );

  const OptionButton = ({ 
    label, 
    selected, 
    onClick 
  }: { 
    label: string; 
    selected: boolean; 
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg transition-all text-sm font-medium
        ${selected 
          ? 'bg-[var(--accent-primary)] text-white shadow-lg' 
          : 'bg-card text-foreground hover:bg-muted border border-border'
        }
      `}
    >
      {label}
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Panel - Character Traits */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Character Traits</h3>
          <p className="text-sm text-muted-foreground">Customize your agent's appearance</p>
        </div>

        {/* Gender */}
        <div>
          <Label className="text-foreground mb-3 block">Gender</Label>
          <div className="flex gap-2">
            <OptionButton 
              label="Male" 
              selected={traits.gender === 'male'}
              onClick={() => setTraits({ ...traits, gender: 'male' })}
            />
            <OptionButton 
              label="Female" 
              selected={traits.gender === 'female'}
              onClick={() => setTraits({ ...traits, gender: 'female' })}
            />
            <OptionButton 
              label="Non-binary" 
              selected={traits.gender === 'non-binary'}
              onClick={() => setTraits({ ...traits, gender: 'non-binary' })}
            />
          </div>
        </div>

        {/* Skin Tone */}
        <div>
          <Label className="text-foreground mb-3 block">Skin Tone</Label>
          <div className="flex gap-2 flex-wrap">
            {skinTones.map((tone) => (
              <ColorButton
                key={tone.value}
                color={tone.value}
                rgb={tone.rgb}
                name={tone.name}
                selected={traits.skinTone === tone.value}
                onClick={() => setTraits({ ...traits, skinTone: tone.value })}
              />
            ))}
          </div>
        </div>

        {/* Hair Style */}
        <div>
          <Label className="text-foreground mb-3 block">Hair Style</Label>
          <div className="grid grid-cols-2 gap-2">
            {hairStyles.map((style) => (
              <OptionButton
                key={style.value}
                label={style.name}
                selected={traits.hairStyle === style.value}
                onClick={() => setTraits({ ...traits, hairStyle: style.value })}
              />
            ))}
          </div>
        </div>

        {/* Hair Color */}
        <div>
          <Label className="text-foreground mb-3 block">Hair Color</Label>
          <div className="flex gap-2 flex-wrap">
            {hairColors.map((color) => (
              <ColorButton
                key={color.value}
                color={color.value}
                rgb={color.rgb}
                name={color.name}
                selected={traits.hairColor === color.value}
                onClick={() => setTraits({ ...traits, hairColor: color.value })}
              />
            ))}
          </div>
        </div>

        {/* Clothing Type */}
        <div>
          <Label className="text-foreground mb-3 block">Clothing Type</Label>
          <div className="grid grid-cols-2 gap-2">
            {clothingTypes.map((type) => (
              <OptionButton
                key={type.value}
                label={type.name}
                selected={traits.clothingType === type.value}
                onClick={() => setTraits({ ...traits, clothingType: type.value })}
              />
            ))}
          </div>
        </div>

        {/* Clothing Color */}
        <div>
          <Label className="text-foreground mb-3 block">Clothing Color</Label>
          <div className="flex gap-2 flex-wrap">
            {clothingColors.map((color) => (
              <ColorButton
                key={color.value}
                color={color.value}
                rgb={color.rgb}
                name={color.name}
                selected={traits.clothingColor === color.value}
                onClick={() => setTraits({ ...traits, clothingColor: color.value })}
              />
            ))}
          </div>
        </div>

        {/* Background */}
        <div>
          <Label className="text-foreground mb-3 block">Background Color</Label>
          <div className="flex gap-2 flex-wrap">
            {backgrounds.map((bg) => (
              <ColorButton
                key={bg.value}
                color={bg.value}
                rgb={bg.rgb}
                name={bg.name}
                selected={traits.background === bg.value}
                onClick={() => setTraits({ ...traits, background: bg.value })}
              />
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <Button 
          onClick={handleGenerate}
          className="w-full bg-[var(--accent-primary)] hover:bg-[var(--accent-dark)] text-white"
        >
          <Wand2 className="w-4 h-4 mr-2" />
          Generate Character
        </Button>
      </div>

      {/* Right Panel - Preview */}
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-xl p-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">Character Preview</h3>
            <p className="text-sm text-muted-foreground mb-6">Your generated character will appear here</p>
          </div>

          {/* Preview Area */}
          <div className="relative">
            <div 
              className="aspect-square rounded-2xl flex items-center justify-center overflow-hidden border-4 border-background shadow-2xl"
              style={{ 
                backgroundColor: traits.background === 'accent' ? 'var(--accent-primary)' : traits.background 
              }}
            >
              {generatedImage ? (
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-background/20 flex items-center justify-center">
                    <Wand2 className="w-16 h-16 text-white/60" />
                  </div>
                  <p className="text-white text-lg font-medium">Character Generated!</p>
                  <p className="text-white/80 text-sm mt-2">3D rendering simulation</p>
                </div>
              ) : (
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-background/10 flex items-center justify-center">
                    <Wand2 className="w-16 h-16 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">Click "Generate Character" to create</p>
                </div>
              )}
            </div>
          </div>

          {/* Trait Summary */}
          <div className="mt-6 bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="text-sm font-semibold text-foreground mb-3">Character Traits:</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Gender:</span>
                <span className="text-foreground ml-2 capitalize">{traits.gender}</span>
              </div>
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Skin:</span>
                <span className="text-foreground ml-2">{skinTones.find(t => t.value === traits.skinTone)?.name}</span>
              </div>
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Hair:</span>
                <span className="text-foreground ml-2">{hairStyles.find(s => s.value === traits.hairStyle)?.name}</span>
              </div>
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Color:</span>
                <span className="text-foreground ml-2">{hairColors.find(c => c.value === traits.hairColor)?.name}</span>
              </div>
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Top:</span>
                <span className="text-foreground ml-2">{clothingTypes.find(t => t.value === traits.clothingType)?.name}</span>
              </div>
              <div>
                <span className="text-[var(--accent-primary)] font-medium">Style:</span>
                <span className="text-foreground ml-2">{clothingColors.find(c => c.value === traits.clothingColor)?.name}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-3">
            <Button 
              onClick={handleSave}
              disabled={!generatedImage}
              className="flex-1 bg-[var(--design-bible-secondary-accent)] hover:bg-[#10B981] text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4 mr-2" />
              Save to Profile
            </Button>
            <Button 
              onClick={() => {/* Download functionality */}}
              disabled={!generatedImage}
              variant="outline"
              className="border-border text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h4 className="text-sm font-semibold text-foreground mb-3">About This System</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--design-bible-secondary-accent)] mt-1.5" />
              <p>Professional ID badge headshot framing</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--design-bible-secondary-accent)] mt-1.5" />
              <p>3D stylized character design</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--design-bible-secondary-accent)] mt-1.5" />
              <p>Deterministic generation for consistency</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--design-bible-secondary-accent)] mt-1.5" />
              <p>Trait-based customization system</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
