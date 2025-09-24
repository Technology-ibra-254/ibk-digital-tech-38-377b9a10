import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface SignupFormProps {
  isVisible: boolean;
  onClose: () => void;
  onSkip: () => void;
}

const SignupForm = ({ isVisible, onClose, onSkip }: SignupFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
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
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError('This email is already registered. Try signing in instead.');
        } else {
          setError(signUpError.message);
        }
      } else {
        setSuccess(true);
        toast.success('Account created successfully! You can now access all features.', {
          duration: 3000,
        });
        
        // Reset form after short delay
        setTimeout(() => {
          setEmail('');
          setPassword('');
          setSuccess(false);
          onClose();
        }, 1500);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div data-signup-form className="fixed inset-0 z-[150] flex items-center justify-center transition-all duration-300 bg-background/80 backdrop-blur-sm animate-fade-in">
      <Card className="w-full max-w-md mx-4 animate-scale-in transition-all duration-300 bg-white dark:bg-background border border-border shadow-elevated">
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
            Join us to access exclusive digital solutions and services
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-10 transition-all duration-200 focus:scale-[1.02] bg-background text-foreground border-border focus:border-primary"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="pl-10 pr-10 transition-all duration-200 focus:scale-[1.02] bg-background text-foreground border-border focus:border-primary"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-2 h-6 w-6 p-0 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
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
            
            <div className="space-y-3">
              <Button
                type="submit"
                className="w-full transition-all duration-200 hover:scale-[1.02] bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/20 border-t-primary-foreground rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  'Sign Up'
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={onSkip}
                className="w-full transition-all duration-200 hover:scale-[1.02] border-muted-foreground/20 text-muted-foreground hover:text-foreground"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Skip for now
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground text-center">
              By signing up, you agree to receive updates about our services
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupForm;