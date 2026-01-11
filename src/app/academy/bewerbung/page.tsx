
'use client';

import { useState } from 'react';
import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { submitApplication } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Section } from '@/components/layout/section';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';

const initialState = {
  message: '',
  errors: {},
};

function SubmitButton({ disabled }: { disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending || disabled}>
      {pending ? 'Wird gesendet...' : 'Bewerbung einreichen'}
    </Button>
  );
}

const steps = [
  { id: '01', name: 'Kontaktdaten', fields: ['name', 'email', 'phone'] },
  { id: '02', name: 'Hintergrund', fields: ['experience', 'goal'] },
  { id: '03', name: 'Motivation', fields: ['message'] },
];

export default function BewerbungPage() {
  const [state, formAction] = useActionState(submitApplication, initialState);
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      experience: '',
      goal: '',
      message: '',
  });

  useEffect(() => {
    if (state?.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Fehler',
        description: state.message,
      });
    }
  }, [state, toast]);
    
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <Section className="py-20 mt-12 sm:py-32">
      <Card className="max-w-2xl mx-auto border-0 shadow-none bg-transparent">
        <CardHeader className="text-center">
          <CardTitle as="h1" className="font-headliner">Bewerbung für einen Schulungsplatz</CardTitle>
          <CardDescription className="max-w-prose mx-auto">
            Wir prüfen jede Bewerbung persönlich, um sicherzustellen, dass unsere Schulungen zu dir und deinen Zielen passen.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-6 sm:border sm:bg-card sm:rounded-lg sm:shadow-sm">
          <div className="mb-8">
            <Progress value={progress} className="w-full h-2" />
             <div className="flex justify-between items-center mt-2 text-sm text-muted-foreground">
                <span>Schritt {currentStep + 1} von {steps.length}</span>
                <span>{steps[currentStep].name}</span>
            </div>
          </div>

          <form action={formAction}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Vollständiger Name</Label>
                      <Input id="name" name="name" placeholder="Maria Muster" required value={formData.name} onChange={handleChange} />
                      {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">E-Mail-Adresse</Label>
                      <Input id="email" name="email" type="email" placeholder="maria@beispiel.com" required value={formData.email} onChange={handleChange} />
                      {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefonnummer</Label>
                      <Input id="phone" name="phone" placeholder="+49 123 456789" required value={formData.phone} onChange={handleChange} />
                      {state?.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone.join(', ')}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                        <Label>Aktuelle Erfahrung</Label>
                        <Select name="experience" required value={formData.experience} onValueChange={(value) => handleSelectChange('experience', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Bitte auswählen" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="beginner">Anfänger (0-1 Jahr)</SelectItem>
                                <SelectItem value="intermediate">Fortgeschritten (1-3 Jahre)</SelectItem>
                                <SelectItem value="expert">Experte (3+ Jahre)</SelectItem>
                            </SelectContent>
                        </Select>
                        {state?.errors?.experience && <p className="text-sm text-destructive">{state.errors.experience.join(", ")}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label>Ihr Hauptziel</Label>
                        <Select name="goal" required value={formData.goal} onValueChange={(value) => handleSelectChange('goal', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Bitte auswählen" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="career_start">Karrierestart</SelectItem>
                                <SelectItem value="service_extension">Portfolio erweitern</SelectItem>
                                <SelectItem value="quality_improvement">Qualität verbessern</SelectItem>
                            </SelectContent>
                        </Select>
                        {state?.errors?.goal && <p className="text-sm text-destructive">{state.errors.goal.join(", ")}</p>}
                    </div>
                  </div>
                )}
                
                {currentStep === 2 && (
                    <div className="space-y-6">
                         <div className="space-y-2">
                            <Label htmlFor="message">Warum möchtest du an dieser Schulung teilnehmen?</Label>
                            <Textarea id="message" name="message" placeholder="Beschreibe kurz deine Motivation und deine beruflichen Ziele." required rows={5} value={formData.message} onChange={handleChange} />
                            {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(", ")}</p>}
                        </div>
                    </div>
                )}
              </motion.div>
            </AnimatePresence>
            
            {/* Navigation */}
            <div className="mt-8 flex justify-between items-center">
              <div>
                {currentStep > 0 && (
                  <Button type="button" variant="ghost" onClick={prevStep}>
                    Zurück
                  </Button>
                )}
              </div>
              <div>
                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep}>
                    Weiter
                  </Button>
                ) : (
                  <div className='flex flex-col items-center gap-4'>
                    <SubmitButton />
                     <p className='text-xs text-center text-muted-foreground max-w-xs'>
                        Eine kurze WhatsApp-Nachricht reicht später aus, um Wünsche oder Änderungen unkompliziert abzustimmen.
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Hidden inputs for full form submission */}
            <input type="hidden" name="name" value={formData.name} />
            <input type="hidden" name="email" value={formData.email} />
            <input type="hidden" name="phone" value={formData.phone} />
            <input type="hidden" name="experience" value={formData.experience} />
            <input type="hidden" name="goal" value={formData.goal} />
            <input type="hidden" name="message" value={formData.message} />
          </form>
        </CardContent>
      </Card>
    </Section>
  );
}
