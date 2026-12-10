import { UserData } from "./UserForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Apple, Drumstick, Wheat, Droplets } from "lucide-react";

interface DietPlanProps {
  userData: UserData;
}

const DietPlan = ({ userData }: DietPlanProps) => {
  const calculateCalories = () => {
    const bmr =
      userData.gender === "male"
        ? 10 * userData.weight + 6.25 * 170 - 5 * userData.age + 5
        : 10 * userData.weight + 6.25 * 160 - 5 * userData.age - 161;

    let calories = bmr * 1.55;

    if (userData.goal === "bulk") calories += 500;
    if (userData.goal === "cut") calories -= 500;
    if (userData.goal === "lean") calories += 200;

    return Math.round(calories);
  };

  const calculateMacros = () => {
    const calories = calculateCalories();
    let protein = 0, carbs = 0, fats = 0;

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

  const calories = calculateCalories();
  const macros = calculateMacros();

  const mealPlans = {
    bulk: {
      breakfast: "Oatmeal with banana, peanut butter, and protein powder • 3 whole eggs with toast",
      lunch: "Grilled chicken breast with brown rice and vegetables • Large portion of lean meat",
      snack: "Greek yogurt with nuts and honey • Protein shake with fruits",
      dinner: "Salmon or lean beef with sweet potato and salad • Cottage cheese before bed",
    },
    lean: {
      breakfast: "Egg whites with oatmeal and berries • Protein smoothie",
      lunch: "Grilled chicken with quinoa and mixed vegetables",
      snack: "Apple with almond butter • Greek yogurt",
      dinner: "Fish or turkey with brown rice and steamed vegetables",
    },
    cut: {
      breakfast: "Egg white omelet with vegetables • Black coffee",
      lunch: "Grilled chicken salad with olive oil dressing",
      snack: "Low-fat cottage cheese • Handful of almonds",
      dinner: "Grilled fish with large portion of vegetables",
    },
    maintenance: {
      breakfast: "Scrambled eggs with whole grain toast and avocado",
      lunch: "Chicken breast with mixed grain rice and vegetables",
      snack: "Mixed nuts and fruit • Protein bar",
      dinner: "Lean protein with balanced carbs and vegetables",
    },
  };

  const currentPlan = mealPlans[userData.goal];

  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Your Diet Plan</h2>
          <p className="text-lg text-muted-foreground">
            Personalized nutrition for your {userData.goal} goals
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-secondary/10 to-accent/10 border-secondary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-secondary" />
              Daily Nutritional Targets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">{calories}</div>
                <div className="text-sm text-muted-foreground">Calories</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-3xl font-bold text-primary mb-1">
                  <Drumstick className="h-6 w-6" />
                  {macros.protein}g
                </div>
                <div className="text-sm text-muted-foreground">Protein</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-3xl font-bold text-accent mb-1">
                  <Wheat className="h-6 w-6" />
                  {macros.carbs}g
                </div>
                <div className="text-sm text-muted-foreground">Carbs</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-3xl font-bold text-secondary mb-1">
                  <Droplets className="h-6 w-6" />
                  {macros.fats}g
                </div>
                <div className="text-sm text-muted-foreground">Fats</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Apple className="h-5 w-5 text-primary" />
                Breakfast
              </CardTitle>
              <CardDescription>Start your day right</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentPlan.breakfast}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Drumstick className="h-5 w-5 text-secondary" />
                Lunch
              </CardTitle>
              <CardDescription>Midday fuel</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentPlan.lunch}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Apple className="h-5 w-5 text-accent" />
                Snacks
              </CardTitle>
              <CardDescription>Keep energy steady</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentPlan.snack}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-primary" />
                Dinner
              </CardTitle>
              <CardDescription>Evening meal</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentPlan.dinner}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 border-primary/20">
          <CardHeader>
            <CardTitle>Important Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Drink plenty of water throughout the day (see Hydration tab)</p>
            <p>• Eat protein with every meal for muscle recovery</p>
            <p>• Choose whole grains over refined carbohydrates</p>
            <p>• Include healthy fats from nuts, avocados, and fish</p>
            <p>• Meal prep on weekends to stay consistent</p>
            <p>• Listen to your body and adjust portions as needed</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DietPlan;
