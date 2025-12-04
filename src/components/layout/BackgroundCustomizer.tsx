'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Palette, Image as ImageIcon, Trash2, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';


const colorSwatches = [
  '#F0F2F5', // Default light gray
  '#E0E7FF', // Light lavender
  '#FFEBEB', // Light pink
  '#E6FFFA', // Light mint
  '#FEF3C7', // Light yellow
  '#2C3E50', // Dark Slate
];

export function BackgroundCustomizer() {
  const [background, setBackground] = useState({ type: 'none', value: '' });
  const [imageUrl, setImageUrl] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    const storedBg = localStorage.getItem('custom-background');
    if (storedBg) {
      try {
        const parsedBg = JSON.parse(storedBg);
        setBackground(parsedBg);
        if (parsedBg.type === 'image' && !parsedBg.value.startsWith('data:')) {
          setImageUrl(parsedBg.value);
        }
      } catch (e) {
        console.error('Failed to parse background from localStorage', e);
      }
    }
  }, []);

  const updateBackground = (type: 'color' | 'image' | 'none', value: string) => {
    const newBg = { type, value };
    setBackground(newBg);
    localStorage.setItem('custom-background', JSON.stringify(newBg));
    // Dispatch a storage event to notify other tabs/windows
    window.dispatchEvent(new Event('storage'));
  };

  const handleClearBackground = () => {
    updateBackground('none', '');
    setImageUrl('');
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      toast({
        variant: 'destructive',
        title: 'File Too Large',
        description: 'Please select an image file smaller than 2MB.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      updateBackground('image', result);
    };
    reader.onerror = () => {
      toast({
        variant: 'destructive',
        title: 'Error Reading File',
        description: 'There was a problem uploading your image. Please try again.',
      });
    };
    reader.readAsDataURL(file);
  };
  
  if (!isMounted) {
    return <div className="h-10 w-10" />;
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Customize Background</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Background</h4>
            <p className="text-sm text-muted-foreground">
              Customize your workspace background.
            </p>
          </div>
          <Tabs defaultValue="color" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="color">Color</TabsTrigger>
              <TabsTrigger value="image">URL</TabsTrigger>
              <TabsTrigger value="upload">Upload</TabsTrigger>
            </TabsList>
            <TabsContent value="color" className="pt-4">
              <div className="grid grid-cols-6 gap-2">
                {colorSwatches.map((color) => (
                  <button
                    key={color}
                    onClick={() => updateBackground('color', color)}
                    className={cn(
                      'h-8 w-8 rounded-full border-2 transition-transform hover:scale-110',
                      background.type === 'color' && background.value === color
                        ? 'border-primary ring-2 ring-primary'
                        : 'border-transparent'
                    )}
                    style={{ backgroundColor: color }}
                    aria-label={`Set background color to ${color}`}
                  />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="image" className="pt-4 space-y-2">
              <Label htmlFor="image-url">Image URL</Label>
              <Input
                id="image-url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
              <Button
                size="sm"
                className="w-full"
                onClick={() => updateBackground('image', imageUrl)}
                disabled={!imageUrl}
              >
                <ImageIcon className="mr-2 h-4 w-4" />
                Set Image
              </Button>
            </TabsContent>
             <TabsContent value="upload" className="pt-4 space-y-2">
              <Label htmlFor="image-upload">Upload an Image</Label>
               <Input 
                id="image-upload" 
                type="file" 
                accept="image/png, image/jpeg, image/gif, image/webp"
                onChange={handleFileChange}
                className="text-xs file:mr-2 file:rounded-md file:border-0 file:bg-primary/10 file:px-2 file:py-1 file:text-primary file:text-xs"
              />
              <p className="text-xs text-muted-foreground">Max file size: 2MB.</p>
            </TabsContent>
          </Tabs>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearBackground}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Reset to Default
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
