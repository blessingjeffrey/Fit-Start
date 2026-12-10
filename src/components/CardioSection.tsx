import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Flame } from "lucide-react";

const cardioExercises = [
  {
    name: "Brisk Walking",
    duration: "20-30 min",
    intensity: "Low",
    calories: "150-200",
    description: "Perfect for beginners. Walk at a pace where you can talk but feel slightly breathless. Great for recovery days.",
    benefits: ["Low impact on joints", "Improves cardiovascular health", "Burns fat steadily"],
  },
  {
    name: "Jogging",
    duration: "15-20 min",
    intensity: "Medium",
    calories: "200-300",
    description: "Light running pace. Start slow and gradually increase duration. Alternate with walking if needed.",
    benefits: ["Burns more calories", "Builds stamina", "Strengthens leg muscles"],
  },
  {
    name: "Jumping Jacks",
    duration: "3-5 min",
    intensity: "Medium",
    calories: "50-80",
    description: "Full body movement. Great for warm-ups or quick cardio bursts. Do 3 sets with 1 minute rest.",
    benefits: ["Full body workout", "Improves coordination", "Quick calorie burn"],
  },
  {
    name: "High Knees",
    duration: "3-5 min",
    intensity: "High",
    calories: "80-100",
    description: "Run in place bringing knees to waist level. Engage core throughout. Do intervals: 30s on, 30s rest.",
    benefits: ["High intensity", "Strengthens core", "Improves leg power"],
  },
  {
    name: "Burpees",
    duration: "5-10 min",
    intensity: "High",
    calories: "100-150",
    description: "Full body explosive movement. Start with 5 reps, rest 30s, repeat. Modify by stepping instead of jumping.",
    benefits: ["Full body conditioning", "Builds explosive power", "Maximum calorie burn"],
  },
  {
    name: "Jump Rope",
    duration: "10-15 min",
    intensity: "Medium-High",
    calories: "150-220",
    description: "Classic cardio exercise. Start with 1-minute intervals. Focus on rhythm over speed initially.",
    benefits: ["Improves coordination", "Great for calves", "Fun and effective"],
  },
];

const CardioSection = () => {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Cardio Exercises</h2>
          <p className="text-lg text-muted-foreground">
            Build endurance, burn calories, and improve heart health
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Cardio Guidelines for Beginners
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Start with low-intensity exercises and gradually increase</p>
            <p>• Aim for 20-30 minutes of cardio, 3-4 times per week</p>
            <p>• Always warm up for 5 minutes before starting</p>
            <p>• Stay hydrated throughout your cardio session</p>
            <p>• Listen to your body - rest if you feel pain or extreme fatigue</p>
            <p>• Combine different exercises to prevent boredom</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cardioExercises.map((exercise, index) => (
            <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2">{exercise.name}</CardTitle>
                    <CardDescription>{exercise.description}</CardDescription>
                  </div>
                  <Badge
                    variant="outline"
                    className={`ml-2 ${
                      exercise.intensity === "Low"
                        ? "border-primary text-primary"
                        : exercise.intensity === "Medium"
                        ? "border-secondary text-secondary"
                        : "border-accent text-accent"
                    }`}
                  >
                    {exercise.intensity}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Heart className="h-5 w-5 mx-auto mb-1 text-secondary" />
                    <div className="text-lg font-bold">{exercise.duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Flame className="h-5 w-5 mx-auto mb-1 text-accent" />
                    <div className="text-lg font-bold">{exercise.calories}</div>
                    <div className="text-xs text-muted-foreground">Calories</div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="text-sm font-semibold">Benefits:</div>
                  {exercise.benefits.map((benefit, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground">
                      • {benefit}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardioSection;
