import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

export interface UserData {
  name: string;
  age: number;
  weight: number;
  gender: "male" | "female";
  goal: "bulk" | "lean" | "cut" | "maintenance";
  workoutLocation: "home" | "gym";
}

interface UserFormProps {
  onSubmit: (data: UserData) => void;
}

const UserForm = ({ onSubmit }: UserFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<UserData>({
    name: "",
    age: 0,
    weight: 0,
    gender: "male",
    goal: "lean",
    workoutLocation: "home",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || formData.age <= 0 || formData.weight <= 0) {
      toast({
        title: "Invalid Input",
        description: "Please fill in all fields with valid values.",
        variant: "destructive",
      });
      return;
    }

    if (formData.age < 16 || formData.age > 80) {
      toast({
        title: "Age Restriction",
        description: "Please enter an age between 16 and 80 years.",
        variant: "destructive",
      });
      return;
    }

    onSubmit(formData);
    toast({
      title: "Success!",
      description: "Your personalized plan is ready.",
    });
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <Card className="w-full max-w-2xl shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">Let's Get Started</CardTitle>
          <CardDescription className="text-center text-base">
            Tell us about yourself to receive your personalized fitness plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age (years)</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="25"
                  min="16"
                  max="80"
                  value={formData.age || ""}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  min="30"
                  max="200"
                  value={formData.weight || ""}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Gender</Label>
              <RadioGroup
                value={formData.gender}
                onValueChange={(value: "male" | "female") => setFormData({ ...formData, gender: value })}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="cursor-pointer">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="cursor-pointer">Female</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Fitness Goal</Label>
              <RadioGroup
                value={formData.goal}
                onValueChange={(value: "bulk" | "lean" | "cut" | "maintenance") =>
                  setFormData({ ...formData, goal: value })
                }
                className="grid grid-cols-2 gap-3"
              >
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="bulk" id="bulk" />
                  <Label htmlFor="bulk" className="cursor-pointer flex-1">
                    <div className="font-medium">Bulk</div>
                    <div className="text-xs text-muted-foreground">Build muscle mass</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="lean" id="lean" />
                  <Label htmlFor="lean" className="cursor-pointer flex-1">
                    <div className="font-medium">Lean Bulk</div>
                    <div className="text-xs text-muted-foreground">Gain muscle, minimize fat</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="cut" id="cut" />
                  <Label htmlFor="cut" className="cursor-pointer flex-1">
                    <div className="font-medium">Cut</div>
                    <div className="text-xs text-muted-foreground">Lose fat, maintain muscle</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="maintenance" id="maintenance" />
                  <Label htmlFor="maintenance" className="cursor-pointer flex-1">
                    <div className="font-medium">Maintenance</div>
                    <div className="text-xs text-muted-foreground">Stay fit and healthy</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Workout Location</Label>
              <RadioGroup
                value={formData.workoutLocation}
                onValueChange={(value: "home" | "gym") =>
                  setFormData({ ...formData, workoutLocation: value })
                }
                className="grid grid-cols-1 gap-3"
              >
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="home" id="home" />
                  <Label htmlFor="home" className="cursor-pointer flex-1">
                    <div className="font-medium">Home Workout</div>
                    <div className="text-xs text-muted-foreground">Bodyweight & minimal equipment exercises</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="gym" id="gym" />
                  <Label htmlFor="gym" className="cursor-pointer flex-1">
                    <div className="font-medium">Gym Workout</div>
                    <div className="text-xs text-muted-foreground">Dumbbells, barbells, cables & machines</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Generate My Plan
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};

export default UserForm;
