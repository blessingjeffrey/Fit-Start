import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dumbbell, Home, Building2 } from "lucide-react";

interface WorkoutPlanProps {
  workoutLocation: string;
}

const muscleAnatomy = {
  chest: {
    title: "Chest Anatomy",
    parts: [
      { name: "Upper Chest", description: "Clavicular head - lift and push upward", exercises: ["Incline Push-ups"] },
      { name: "Middle Chest", description: "Sternal head - main mass and strength", exercises: ["Push-ups", "Wide Push-ups"] },
      { name: "Lower Chest", description: "Lower sternal - definition and fullness", exercises: ["Decline Push-ups"] }
    ]
  },
  back: {
    title: "Back Anatomy",
    parts: [
      { name: "Upper Back", description: "Traps and rhomboids - posture and thickness", exercises: ["Reverse Snow Angels", "Prone Y-W-T"] },
      { name: "Middle Back", description: "Lats and mid-traps - width and V-shape", exercises: ["Superman Hold"] },
      { name: "Lower Back", description: "Erector spinae - core stability", exercises: ["Bridge"] }
    ]
  },
  shoulders: {
    title: "Shoulder Anatomy",
    parts: [
      { name: "Front Deltoid", description: "Anterior head - pushing movements", exercises: ["Pike Push-ups", "Front Arm Raises"] },
      { name: "Side Deltoid", description: "Medial head - shoulder width", exercises: ["Lateral Arm Raises"] },
      { name: "Rear Deltoid", description: "Posterior head - shoulder balance", exercises: ["Shoulder Taps"] }
    ]
  },
  arms: {
    title: "Arm Anatomy",
    parts: [
      { name: "Biceps", description: "Front of upper arm - elbow flexion", exercises: ["Isometric Curls"] },
      { name: "Triceps", description: "Back of upper arm - elbow extension", exercises: ["Diamond Push-ups", "Dips (Chair)"] },
      { name: "Forearms", description: "Lower arm - grip strength", exercises: ["Wall Push"] }
    ]
  },
  legs: {
    title: "Leg Anatomy",
    parts: [
      { name: "Quadriceps", description: "Front thigh - knee extension", exercises: ["Bodyweight Squats", "Wall Sit"] },
      { name: "Hamstrings", description: "Back thigh - knee flexion", exercises: ["Lunges"] },
      { name: "Calves", description: "Lower leg - ankle movement", exercises: ["Calf Raises"] }
    ]
  },
  core: {
    title: "Core Anatomy",
    parts: [
      { name: "Upper Abs", description: "Rectus abdominis - trunk flexion", exercises: ["Crunches"] },
      { name: "Lower Abs", description: "Lower rectus - leg raises", exercises: ["Leg Raises"] },
      { name: "Obliques", description: "Side abs - rotation and stability", exercises: ["Bicycle Crunches", "Plank"] }
    ]
  }
};

const homeWorkoutData = {
  chest: [
    { name: "Push-ups", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Middle Chest", videoUrl: "https://www.youtube.com/embed/IODxDxX7oi4", description: "Standard push-ups targeting entire chest. Keep body straight, hands shoulder-width apart. Lower chest to ground, push back up. Breathe in going down, out going up." },
    { name: "Incline Push-ups", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Upper Chest", videoUrl: "https://www.youtube.com/embed/_l3ySVKYVJ8", description: "Hands elevated on bench. Easier variation emphasizing upper chest. Keep core tight throughout." },
    { name: "Decline Push-ups", sets: "3", reps: "8-10", rest: "2:30-3:00 min", target: "Lower Chest", videoUrl: "https://www.youtube.com/embed/SKPab2YC8BE", description: "Feet elevated on bench. Advanced variation targeting lower chest. Control the descent." },
    { name: "Wide Push-ups", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Middle Chest (Outer)", videoUrl: "https://www.youtube.com/embed/Eh00_rniF8E", description: "Hands placed wider than shoulders. Emphasizes outer chest. Greater range of motion." },
  ],
  back: [
    { name: "Superman Hold", sets: "3", reps: "20-30s", rest: "2:30-3:00 min", target: "Middle & Lower Back", videoUrl: "https://www.youtube.com/embed/z6PJMT2y8GQ", description: "Lie face down, simultaneously lift arms and legs. Hold at top. Strengthens entire posterior chain." },
    { name: "Reverse Snow Angels", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Upper Back", videoUrl: "https://www.youtube.com/embed/HSt9R18WkKg", description: "Face down, arms at sides. Move arms in arc motion to overhead. Targets upper back and rear delts." },
    { name: "Prone Y-W-T", sets: "3", reps: "10 each", rest: "2:30-3:00 min", target: "Upper Back & Traps", videoUrl: "https://www.youtube.com/embed/rAeSaEy0lXk", description: "Form Y, W, T shapes while prone. Thumbs up position. Improves posture and shoulder health." },
    { name: "Bridge", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Lower Back & Glutes", videoUrl: "https://www.youtube.com/embed/wPM8icPu6H8", description: "Lying on back, push hips up. Squeeze glutes at top. Strengthens lower back safely." },
  ],
  shoulders: [
    { name: "Pike Push-ups", sets: "3", reps: "8-12", rest: "2:30-3:00 min", target: "Front Deltoid", videoUrl: "https://www.youtube.com/embed/x2HEIRLx7dg", description: "Hips elevated, inverted V position. Head between arms. Primary shoulder mass builder." },
    { name: "Lateral Arm Raises", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Side Deltoid", videoUrl: "https://www.youtube.com/embed/3VcKaXpzqRo", description: "Use water bottles initially. Raise arms to sides until parallel. Creates shoulder width." },
    { name: "Front Arm Raises", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Front Deltoid", videoUrl: "https://www.youtube.com/embed/qzSDDkJEzPI", description: "Raise arms forward to shoulder height. Keep slight elbow bend. Alternate arms for control." },
    { name: "Shoulder Taps", sets: "3", reps: "20 total", rest: "2:30-3:00 min", target: "Rear Deltoid & Stability", videoUrl: "https://www.youtube.com/embed/q7FVH35fO_U", description: "Plank position, tap opposite shoulder. Minimal hip rotation. Builds stability and endurance." },
  ],
  arms: [
    { name: "Diamond Push-ups", sets: "3", reps: "8-12", rest: "2:30-3:00 min", target: "Triceps (All Three Heads)", videoUrl: "https://www.youtube.com/embed/J0DnG1_S92I", description: "Hands close forming diamond shape. Elbows stay tight to body. Best triceps mass builder." },
    { name: "Dips (Chair)", sets: "3", reps: "10-15", rest: "2:30-3:00 min", target: "Triceps (Long Head)", videoUrl: "https://www.youtube.com/embed/0326dy_-CzM", description: "Hands on stable chair. Lower body by bending elbows. Don't go too deep initially." },
    { name: "Isometric Curls", sets: "3", reps: "30s hold", rest: "2:30-3:00 min", target: "Biceps (Peak)", videoUrl: "https://www.youtube.com/embed/ykJmrZ5v0Oo", description: "Arms bent 90 degrees. Hold position under tension. Use wall for resistance if needed." },
    { name: "Wall Push", sets: "3", reps: "20-30s", rest: "2:30-3:00 min", target: "Forearms & Biceps", videoUrl: "https://www.youtube.com/embed/GRKHYnuBUxc", description: "Push palms against wall. Isometric tension. Builds forearm strength and grip." },
  ],
  legs: [
    { name: "Bodyweight Squats", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Quadriceps & Glutes", videoUrl: "https://www.youtube.com/embed/aclHkVaku9U", description: "Feet shoulder-width. Lower until thighs parallel. Push through heels. Foundation exercise." },
    { name: "Lunges", sets: "3", reps: "12 each leg", rest: "2:30-3:00 min", target: "Quads, Hamstrings & Glutes", videoUrl: "https://www.youtube.com/embed/QOVaHwm-Q6U", description: "Step forward, lower back knee. Front knee over ankle. Alternate legs. Balance and strength." },
    { name: "Calf Raises", sets: "3", reps: "20-25", rest: "2:30-3:00 min", target: "Calves (Gastrocnemius)", videoUrl: "https://www.youtube.com/embed/gwLzBJYoWlI", description: "Rise on toes, full range. Pause at top. Hold wall for balance. Essential for lower leg." },
    { name: "Wall Sit", sets: "3", reps: "30-45s", rest: "2:30-3:00 min", target: "Quadriceps (Endurance)", videoUrl: "https://www.youtube.com/embed/y-wV4Venusw", description: "Back against wall, 90-degree thighs. Hold position. Builds mental toughness and endurance." },
  ],
  core: [
    { name: "Plank", sets: "3", reps: "30-60s", rest: "2:30-3:00 min", target: "Entire Core & Obliques", videoUrl: "https://www.youtube.com/embed/ASdvN_XEl_c", description: "Forearms on ground, body straight. Don't sag hips. Breathe normally. Core foundation." },
    { name: "Crunches", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Upper Abs", videoUrl: "https://www.youtube.com/embed/Xyd_fa5zoEU", description: "Lift shoulder blades only. Hands behind head lightly. Control the movement. Exhale up." },
    { name: "Bicycle Crunches", sets: "3", reps: "20 total", rest: "2:30-3:00 min", target: "Obliques & Lower Abs", videoUrl: "https://www.youtube.com/embed/9FGilxCbdz8", description: "Elbow to opposite knee. Extend other leg. Slow, controlled rotation. Best oblique exercise." },
    { name: "Leg Raises", sets: "3", reps: "10-15", rest: "2:30-3:00 min", target: "Lower Abs", videoUrl: "https://www.youtube.com/embed/JB2oyawG9KI", description: "Lying flat, raise straight legs. Lower slowly without touching ground. Keep lower back pressed down." },
  ],
};

const gymWorkoutData = {
  chest: [
    { name: "Barbell Bench Press", sets: "4", reps: "8-10", rest: "2:30-3:00 min", target: "Middle Chest", videoUrl: "https://www.youtube.com/embed/rT7DgCr-3pg", description: "Lie on flat bench, lower barbell to mid-chest with controlled motion. Press up explosively. Keep feet planted, shoulder blades retracted. Breathe in on descent, out on push." },
    { name: "Incline Dumbbell Press", sets: "4", reps: "10-12", rest: "2:30-3:00 min", target: "Upper Chest", videoUrl: "https://www.youtube.com/embed/8iPEnn-ltC8", description: "Set bench at 30-45 degrees. Press dumbbells from chest level to full extension. Keep elbows at 45-degree angle. Perfect for upper chest development." },
    { name: "Cable Chest Fly", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Middle Chest (Outer)", videoUrl: "https://www.youtube.com/embed/Iwe6AmxVf7o", description: "Stand between cable machine, bring handles together in front. Slight elbow bend throughout. Focus on squeezing chest at peak contraction." },
    { name: "Decline Bench Press", sets: "3", reps: "8-10", rest: "2:30-3:00 min", target: "Lower Chest", videoUrl: "https://www.youtube.com/embed/LfyQBUKR8SE", description: "Lie on decline bench, lower barbell to lower chest. Push up with control. Targets lower pectoral fibers effectively." },
  ],
  back: [
    { name: "Lat Pulldown", sets: "4", reps: "10-12", rest: "2:30-3:00 min", target: "Middle Back (Lats)", videoUrl: "https://www.youtube.com/embed/CAwf7n6Luuc", description: "Pull bar down to upper chest, lean back slightly. Focus on pulling with elbows, not hands. Squeeze shoulder blades together at bottom." },
    { name: "Barbell Row", sets: "4", reps: "8-10", rest: "2:30-3:00 min", target: "Upper & Middle Back", videoUrl: "https://www.youtube.com/embed/FWJR5Ve8bnQ", description: "Bend at hips, pull barbell to lower chest. Keep back straight, core tight. Pull with elbows close to body. Excellent mass builder." },
    { name: "Seated Cable Row", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Middle Back & Lats", videoUrl: "https://www.youtube.com/embed/xQNrFHEMhI4", description: "Pull handle to abdomen, keep torso upright. Squeeze shoulder blades together. Slow negative for maximum muscle engagement." },
    { name: "Deadlift", sets: "3", reps: "6-8", rest: "2:30-3:00 min", target: "Lower Back & Overall", videoUrl: "https://www.youtube.com/embed/op9kVnSso6Q", description: "Hip-hinge movement, keep bar close to body. Neutral spine throughout. King of exercises for overall back development and strength." },
  ],
  shoulders: [
    { name: "Overhead Barbell Press", sets: "4", reps: "8-10", rest: "2:30-3:00 min", target: "Front Deltoid", videoUrl: "https://www.youtube.com/embed/2yjwXTZQDDI", description: "Press barbell overhead from shoulder height. Keep core tight, avoid excessive back arch. Primary shoulder mass builder." },
    { name: "Dumbbell Lateral Raise", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Side Deltoid", videoUrl: "https://www.youtube.com/embed/3VcKaXpzqRo", description: "Raise dumbbells to sides until parallel with ground. Slight elbow bend, lead with elbows. Creates shoulder width." },
    { name: "Cable Face Pull", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Rear Deltoid", videoUrl: "https://www.youtube.com/embed/rep-qVOkqgk", description: "Pull rope attachment towards face, separate handles at end. Excellent for rear delts and rotator cuff health." },
    { name: "Arnold Press", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Front & Side Deltoid", videoUrl: "https://www.youtube.com/embed/6Z15_WdXmVw", description: "Start with palms facing you, rotate while pressing. Hits all three deltoid heads. Named after Arnold Schwarzenegger." },
  ],
  arms: [
    { name: "Barbell Curl", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Biceps (Both Heads)", videoUrl: "https://www.youtube.com/embed/kwG2ipFRgfo", description: "Curl barbell with supinated grip. Keep elbows stationary, no swinging. Best mass builder for biceps." },
    { name: "Hammer Curl", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Biceps & Forearms", videoUrl: "https://www.youtube.com/embed/zC3nLlEvin4", description: "Neutral grip dumbbell curl. Targets brachialis and forearms. Builds thickness to upper arm." },
    { name: "Rope Pushdown", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Triceps (Lateral Head)", videoUrl: "https://www.youtube.com/embed/_gsUck-7M74", description: "Push rope down, split handles at bottom. Keep elbows locked at sides. Squeeze triceps at full extension." },
    { name: "Overhead Tricep Extension", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Triceps (Long Head)", videoUrl: "https://www.youtube.com/embed/YbX7Wd8jQ-Q", description: "Extend dumbbell overhead, lower behind head. Keep elbows pointing up. Targets long head for tricep mass." },
    { name: "Preacher Curl", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Biceps (Peak)", videoUrl: "https://www.youtube.com/embed/fIWP-FRFNU0", description: "Curl on preacher bench, isolates biceps completely. No momentum possible. Builds bicep peak." },
  ],
  legs: [
    { name: "Barbell Squat", sets: "4", reps: "8-10", rest: "2:30-3:00 min", target: "Quadriceps & Glutes", videoUrl: "https://www.youtube.com/embed/ultWZbUMPL8", description: "Lower until thighs parallel to ground. Keep chest up, knees tracking over toes. King of leg exercises." },
    { name: "Leg Press", sets: "4", reps: "12-15", rest: "2:30-3:00 min", target: "Quadriceps", videoUrl: "https://www.youtube.com/embed/IZxyjW7MPJQ", description: "Push platform up, don't lock knees at top. Lower with control. Safer alternative to squats for beginners." },
    { name: "Romanian Deadlift", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Hamstrings & Glutes", videoUrl: "https://www.youtube.com/embed/2SHsk9AzdjA", description: "Hip-hinge with slight knee bend. Feel stretch in hamstrings. Best exercise for posterior chain development." },
    { name: "Leg Curl", sets: "3", reps: "12-15", rest: "2:30-3:00 min", target: "Hamstrings", videoUrl: "https://www.youtube.com/embed/ELOCsoDSmrg", description: "Curl heels towards glutes on machine. Squeeze at top. Isolates hamstrings effectively." },
    { name: "Standing Calf Raise", sets: "4", reps: "15-20", rest: "2:30-3:00 min", target: "Calves (Gastrocnemius)", videoUrl: "https://www.youtube.com/embed/gwLzBJYoWlI", description: "Rise on toes with weight, full range of motion. Pause at top. Essential for lower leg development." },
  ],
  core: [
    { name: "Cable Crunch", sets: "3", reps: "15-20", rest: "2:30-3:00 min", target: "Upper Abs", videoUrl: "https://www.youtube.com/embed/Xyd_fa5zoEU", description: "Kneel at cable machine, crunch down. Keep hips stationary, flex spine. Weighted ab work for growth." },
    { name: "Hanging Leg Raise", sets: "3", reps: "10-15", rest: "2:30-3:00 min", target: "Lower Abs", videoUrl: "https://www.youtube.com/embed/JB2oyawG9KI", description: "Hang from bar, raise legs to 90 degrees. Control the descent. Advanced lower ab exercise." },
    { name: "Russian Twist", sets: "3", reps: "20 each side", rest: "2:30-3:00 min", target: "Obliques", videoUrl: "https://www.youtube.com/embed/wkD8rjkodUI", description: "Sit with feet elevated, twist torso side to side. Hold weight for resistance. Dynamic oblique work." },
    { name: "Ab Wheel Rollout", sets: "3", reps: "10-12", rest: "2:30-3:00 min", target: "Entire Core", videoUrl: "https://www.youtube.com/embed/EXm0BYpel3o", description: "Roll wheel forward, keep core tight. Don't let hips sag. One of the most effective core exercises." },
  ],
};

const WorkoutPlan = ({ workoutLocation }: WorkoutPlanProps) => {
  const workoutData = workoutLocation === "gym" ? gymWorkoutData : homeWorkoutData;
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Your Workout Plan</h2>
          <p className="text-lg text-muted-foreground">
            Beginner-friendly exercises with proper form guidance
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {workoutLocation === "gym" ? (
                <Building2 className="h-5 w-5 text-primary" />
              ) : (
                <Home className="h-5 w-5 text-primary" />
              )}
              Training Schedule ({workoutLocation === "gym" ? "Gym" : "Home"} Workout)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">First Month (Single Muscle)</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Monday: Chest</li>
                  <li>• Tuesday: Back</li>
                  <li>• Wednesday: Rest</li>
                  <li>• Thursday: Shoulders</li>
                  <li>• Friday: Arms</li>
                  <li>• Saturday: Legs + Core</li>
                  <li>• Sunday: Rest</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">After First Month (Combined)</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Monday: Chest + Triceps</li>
                  <li>• Tuesday: Back + Biceps</li>
                  <li>• Wednesday: Rest</li>
                  <li>• Thursday: Shoulders + Abs</li>
                  <li>• Friday: Legs + Core</li>
                  <li>• Saturday: Full Body Light</li>
                  <li>• Sunday: Rest</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="chest" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="chest">Chest</TabsTrigger>
            <TabsTrigger value="back">Back</TabsTrigger>
            <TabsTrigger value="shoulders">Shoulders</TabsTrigger>
            <TabsTrigger value="arms">Arms</TabsTrigger>
            <TabsTrigger value="legs">Legs</TabsTrigger>
            <TabsTrigger value="core">Core</TabsTrigger>
          </TabsList>

          {Object.entries(workoutData).map(([muscle, exercises]) => (
            <TabsContent key={muscle} value={muscle} className="space-y-6">
              <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                <CardHeader>
                  <CardTitle>{muscleAnatomy[muscle as keyof typeof muscleAnatomy].title}</CardTitle>
                  <CardDescription>Understanding the muscle parts helps you train effectively</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {muscleAnatomy[muscle as keyof typeof muscleAnatomy].parts.map((part, idx) => (
                      <div key={idx} className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-primary">{part.name}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{part.description}</p>
                        <p className="text-xs text-muted-foreground">
                          Exercises: {part.exercises.join(", ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {exercises.map((exercise, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{exercise.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs">{exercise.target}</Badge>
                        </div>
                        <CardDescription className="mt-2">{exercise.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
                      <iframe
                        width="100%"
                        height="100%"
                        src={exercise.videoUrl}
                        title={exercise.name}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-muted rounded-lg p-3">
                        <div className="text-2xl font-bold text-primary">{exercise.sets}</div>
                        <div className="text-xs text-muted-foreground">Sets</div>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="text-2xl font-bold text-secondary">{exercise.reps}</div>
                        <div className="text-xs text-muted-foreground">Reps</div>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="text-2xl font-bold text-accent">{exercise.rest}</div>
                        <div className="text-xs text-muted-foreground">Rest</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default WorkoutPlan;
