import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { X, User, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface SignupFormProps {
  isVisible: boolean;
  onClose: () => void;
}

const SERVICES = [
  { id: 'web-development', label: 'Web Development' },
  { id: 'graphics-design', label: 'Graphics Design' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
  { id: 'branding', label: 'Branding & Identity' },
  { id: 'consulting', label: 'Tech Consulting' },
];

const SignupForm = ({ isVisible, onClose }: SignupFormProps) => {
  const [fullName, setFullName] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name');
      return false;
    }
    if (!selectedService) {
      setError('Please select a service you are interested in');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Store user preferences in localStorage
      localStorage.setItem('userPreferences', JSON.stringify({
        fullName: fullName.trim(),
        selectedService,
        timestamp: new Date().toISOString()
      }));

      setSuccess(true);
      toast.success('Welcome! Enjoy exploring our services.', {
        duration: 3000,
      });
      
      // Reset form and close after short delay
      setTimeout(() => {
        setFullName('');
        setSelectedService('');
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Form error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div data-signup-form className="fixed inset-0 z-[150] flex items-center justify-center animate-fade-in pointer-events-none">
      <Card className="w-full max-w-md mx-4 animate-scale-in transition-all duration-300 bg-white dark:bg-background border border-border shadow-elevated pointer-events-auto">
        <CardHeader className="relative text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-2 right-2 h-8 w-8 p-0 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <X className="h-4 w-4" />
          </Button>
          
          {/* Profile Image */}
          <div className="flex justify-center mb-4">
            <img
              src="/lovable-uploads/2dec825e-20a1-45a6-9568-5a5f83629024.png"
              alt="iBK Digital Tech Logo"
              className="w-20 h-20 rounded-full object-contain bg-white p-2 shadow-lg"
            />
          </div>
          
          <CardTitle className="text-xl font-semibold text-foreground">
            Welcome to iBK Digital Tech
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Tell us about yourself to get started
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="pl-10 transition-all duration-200 focus:scale-[1.02] bg-background text-foreground border-border focus:border-primary"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">
                Which service are you interested in? <span className="text-destructive">*</span>
              </Label>
              <RadioGroup value={selectedService} onValueChange={setSelectedService}>
                <div className="space-y-3">
                  {SERVICES.map((service) => (
                    <div key={service.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                      <RadioGroupItem value={service.id} id={service.id} />
                      <Label 
                        htmlFor={service.id} 
                        className="flex-1 cursor-pointer text-foreground font-normal"
                      >
                        {service.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md animate-fade-in">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="flex items-center space-x-2 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-md animate-fade-in">
                <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <p className="text-sm text-emerald-600 dark:text-emerald-400">Account created successfully! Check your email.</p>
              </div>
            )}
            
            <Button
              type="submit"
              className="w-full transition-all duration-200 hover:scale-[1.02] bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin"></div>
                  <span>Getting Started...</span>
                </div>
              ) : (
                'Continue'
              )}
            </Button>
            
            <p className="text-xs text-muted-foreground text-center">
              No account needed. Just tell us what you're interested in!
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupForm;