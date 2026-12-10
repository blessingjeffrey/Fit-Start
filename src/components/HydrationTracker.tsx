import { useState } from "react";
import { UserData } from "./UserForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Droplet, Plus, Minus } from "lucide-react";

interface HydrationTrackerProps {
  userData: UserData;
}

const HydrationTracker = ({ userData }: HydrationTrackerProps) => {
  const calculateWaterIntake = () => {
    const minWater = 3.0;
    const maxWater = 4.0;
    return { min: minWater, max: maxWater };
  };

  const waterRange = calculateWaterIntake();
  const dailyGoal = waterRange.max;
  const [currentIntake, setCurrentIntake] = useState(0);
  
  const glassSize = 0.25; // 250ml = 0.25L

  const addGlass = () => {
    if (currentIntake < dailyGoal) {
      setCurrentIntake(Math.min(currentIntake + glassSize, dailyGoal));
    }
  };

  const removeGlass = () => {
    if (currentIntake > 0) {
      setCurrentIntake(Math.max(currentIntake - glassSize, 0));
    }
  };

  const percentage = Math.round((currentIntake / dailyGoal) * 100);
  const glassesConsumed = Math.round(currentIntake / glassSize);
  const totalGlasses = Math.ceil(dailyGoal / glassSize);

  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Hydration Tracker</h2>
          <p className="text-lg text-muted-foreground">
            Stay hydrated for optimal performance and recovery
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplet className="h-5 w-5 text-accent" />
              Daily Hydration Goal
            </CardTitle>
            <CardDescription>
              Optimal hydration for muscle growth and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold text-accent mb-2">
                {currentIntake.toFixed(1)}L
              </div>
              <div className="text-muted-foreground">
                Target: {waterRange.min}-{waterRange.max}L daily ({percentage}%)
              </div>
            </div>
            
            <Progress value={percentage} className="h-4 mb-6" />
            
            <div className="flex items-center justify-center gap-4">
              <Button
                size="lg"
                variant="outline"
                onClick={removeGlass}
                disabled={currentIntake === 0}
              >
                <Minus className="h-4 w-4" />
              </Button>
              
              <div className="text-center">
                <div className="text-2xl font-semibold">
                  {glassesConsumed} / {totalGlasses}
                </div>
                <div className="text-sm text-muted-foreground">glasses (250ml)</div>
              </div>
              
              <Button
                size="lg"
                onClick={addGlass}
                disabled={currentIntake >= dailyGoal}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Why Hydration Matters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>• Improves workout performance and endurance</p>
            <p>• Aids in muscle recovery and reduces soreness</p>
            <p>• Helps maintain energy levels throughout the day</p>
            <p>• Supports healthy metabolism and digestion</p>
            <p>• Regulates body temperature during exercise</p>
            <p>• Prevents dehydration-related fatigue and headaches</p>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Hydration Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>• Drink a glass of water first thing in the morning</p>
            <p>• Carry a water bottle with you throughout the day</p>
            <p>• Drink before, during, and after workouts</p>
            <p>• Set reminders on your phone to drink water</p>
            <p>• Increase intake on hot days or intense workout days</p>
            <p>• Monitor your urine color - pale yellow is ideal</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HydrationTracker;
