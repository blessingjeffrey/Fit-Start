import { UserData } from "./UserForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Utensils, Droplet, Activity } from "lucide-react";

interface DashboardProps {
  userData: UserData;
  onNavigate: (section: string) => void;
}

const Dashboard = ({ userData, onNavigate }: DashboardProps) => {
  const calculateBMI = () => {
    const heightEstimate = 1.7; // Average height estimate
    const bmi = (userData.weight / (heightEstimate * heightEstimate)).toFixed(1);
    return bmi;
  };

  const calculateCalories = () => {
    // Harris-Benedict Formula (simplified)
    const bmr =
      userData.gender === "male"
        ? 10 * userData.weight + 6.25 * 170 - 5 * userData.age + 5
        : 10 * userData.weight + 6.25 * 160 - 5 * userData.age - 161;

    const activityMultiplier = 1.55; // Moderate activity
    let calories = bmr * activityMultiplier;

    if (userData.goal === "bulk") calories += 500;
    if (userData.goal === "cut") calories -= 500;
    if (userData.goal === "lean") calories += 200;

    return Math.round(calories);
  };

  const calculateMacros = () => {
    const calories = calculateCalories();
    let protein = 0,
      carbs = 0,
      fats = 0;

    switch (userData.goal) {
      case "bulk":
        protein = Math.round(userData.weight * 2.2);
        fats = Math.round((calories * 0.25) / 9);
        carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
        break;
      case "lean":
        protein = Math.round(userData.weight * 2);
        fats = Math.round((calories * 0.25) / 9);
        carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
        break;
      case "cut":
        protein = Math.round(userData.weight * 2.5);
        fats = Math.round((calories * 0.25) / 9);
        carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
        break;
      default:
        protein = Math.round(userData.weight * 1.8);
        fats = Math.round((calories * 0.3) / 9);
        carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
    }

    return { protein, carbs, fats };
  };

  const calculateWaterIntake = () => {
    return "3-4";
  };

  const calories = calculateCalories();
  const macros = calculateMacros();
  const waterIntake = calculateWaterIntake();

  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Welcome, {userData.name}!</h2>
          <p className="text-lg text-muted-foreground">
            Your personalized fitness plan is ready
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">BMI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{calculateBMI()}</div>
              <p className="text-xs text-muted-foreground mt-1">Body Mass Index</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Daily Calories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{calories}</div>
              <p className="text-xs text-muted-foreground mt-1">kcal per day</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Protein Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{macros.protein}g</div>
              <p className="text-xs text-muted-foreground mt-1">per day</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Water Intake</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{waterIntake}L</div>
              <p className="text-xs text-muted-foreground mt-1">per day</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover:shadow-[var(--shadow-hover)] transition-shadow cursor-pointer" onClick={() => onNavigate("workouts")}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Dumbbell className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Your Workout Plan</CardTitle>
                  <CardDescription>Personalized exercises for beginners</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Start with single muscle group training, progressing to compound movements over time.
              </p>
              <Button className="w-full">View Workouts</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-shadow cursor-pointer" onClick={() => onNavigate("diet")}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Utensils className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <CardTitle>Your Diet Plan</CardTitle>
                  <CardDescription>Customized nutrition guidance</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {calories} calories | {macros.protein}g protein | {macros.carbs}g carbs | {macros.fats}g fats
              </p>
              <Button className="w-full">View Diet Plan</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-shadow cursor-pointer" onClick={() => onNavigate("hydration")}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Droplet className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle>Hydration Tracker</CardTitle>
                  <CardDescription>Stay hydrated throughout the day</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Drink {waterIntake}L of water daily for optimal performance and recovery.
              </p>
              <Button className="w-full">Track Hydration</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-shadow cursor-pointer" onClick={() => onNavigate("cardio")}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Cardio Exercises</CardTitle>
                  <CardDescription>Improve endurance and stamina</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Beginner-friendly cardio routines to boost your fitness and burn calories.
              </p>
              <Button className="w-full">View Cardio</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-shadow cursor-pointer" onClick={() => onNavigate("nutrition")}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Utensils className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <CardTitle>Food Nutrition Guide</CardTitle>
                  <CardDescription>Indian food macros per 100g</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Know exactly what you're eating with detailed nutrition information for Indian foods.
              </p>
              <Button className="w-full">View Nutrition Guide</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
