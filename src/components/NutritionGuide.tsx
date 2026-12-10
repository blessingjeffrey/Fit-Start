import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Apple, Egg, Fish, Coffee } from "lucide-react";

const indianFoodNutrition = {
  proteins: [
    { name: "Chicken Breast", protein: 31, carbs: 0, fats: 3.6, per: "100g", icon: "🍗" },
    { name: "Whole Egg", protein: 13, carbs: 1.1, fats: 11, per: "100g (2 eggs)", icon: "🥚" },
    { name: "Egg White", protein: 11, carbs: 0.7, fats: 0.2, per: "100g (3 whites)", icon: "🥚" },
    { name: "Paneer", protein: 18, carbs: 1.2, fats: 20, per: "100g", icon: "🧈" },
    { name: "Fish (Rohu)", protein: 16, carbs: 0, fats: 2, per: "100g", icon: "🐟" },
    { name: "Lentils (Dal)", protein: 9, carbs: 20, fats: 0.4, per: "100g cooked", icon: "🍲" },
    { name: "Chickpeas (Chana)", protein: 8.9, carbs: 27, fats: 2.6, per: "100g cooked", icon: "🫘" },
    { name: "Soya Chunks", protein: 52, carbs: 33, fats: 0.5, per: "100g dry", icon: "🥘" },
    { name: "Greek Yogurt", protein: 10, carbs: 3.6, fats: 0.4, per: "100g", icon: "🥛" },
    { name: "Milk (Buffalo)", protein: 3.7, carbs: 5, fats: 6.9, per: "100ml", icon: "🥛" },
  ],
  carbs: [
    { name: "White Rice", protein: 2.7, carbs: 28, fats: 0.3, per: "100g cooked", icon: "🍚" },
    { name: "Brown Rice", protein: 2.6, carbs: 23, fats: 0.9, per: "100g cooked", icon: "🍚" },
    { name: "Roti (Wheat)", protein: 3.1, carbs: 15, fats: 0.4, per: "1 medium roti (30g)", icon: "🫓" },
    { name: "Oats", protein: 13, carbs: 66, fats: 7, per: "100g dry", icon: "🥣" },
    { name: "Sweet Potato", protein: 1.6, carbs: 20, fats: 0.1, per: "100g", icon: "🍠" },
    { name: "Potato", protein: 2, carbs: 17, fats: 0.1, per: "100g", icon: "🥔" },
    { name: "Banana", protein: 1.1, carbs: 23, fats: 0.3, per: "100g (1 medium)", icon: "🍌" },
    { name: "Poha", protein: 2, carbs: 25, fats: 0.2, per: "100g cooked", icon: "🍚" },
  ],
  fats: [
    { name: "Almonds", protein: 21, carbs: 22, fats: 49, per: "100g (23 almonds)", icon: "🥜" },
    { name: "Peanuts", protein: 26, carbs: 16, fats: 49, per: "100g", icon: "🥜" },
    { name: "Walnuts", protein: 15, carbs: 14, fats: 65, per: "100g", icon: "🌰" },
    { name: "Peanut Butter", protein: 25, carbs: 20, fats: 50, per: "100g", icon: "🥜" },
    { name: "Ghee", protein: 0, carbs: 0, fats: 99, per: "100g (1 tbsp = 15g)", icon: "🧈" },
    { name: "Coconut Oil", protein: 0, carbs: 0, fats: 99, per: "100ml", icon: "🥥" },
    { name: "Olive Oil", protein: 0, carbs: 0, fats: 100, per: "100ml", icon: "🫒" },
    { name: "Flaxseeds", protein: 18, carbs: 29, fats: 42, per: "100g", icon: "🌾" },
  ],
  vegetables: [
    { name: "Spinach (Palak)", protein: 2.9, carbs: 3.6, fats: 0.4, per: "100g", icon: "🥬" },
    { name: "Broccoli", protein: 2.8, carbs: 7, fats: 0.4, per: "100g", icon: "🥦" },
    { name: "Tomato", protein: 0.9, carbs: 3.9, fats: 0.2, per: "100g", icon: "🍅" },
    { name: "Cucumber", protein: 0.7, carbs: 3.6, fats: 0.1, per: "100g", icon: "🥒" },
    { name: "Carrot", protein: 0.9, carbs: 10, fats: 0.2, per: "100g", icon: "🥕" },
    { name: "Capsicum", protein: 1, carbs: 6, fats: 0.3, per: "100g", icon: "🫑" },
  ],
};

const NutritionGuide = () => {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Indian Food Nutrition Guide</h2>
          <p className="text-lg text-muted-foreground">
            Know exactly what you're eating - Plan your meals with precision
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Apple className="h-5 w-5 text-primary" />
              How to Use This Guide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• All values are per 100g unless specified differently</p>
            <p>• Calculate your daily intake based on your macro targets</p>
            <p>• Example: 2 whole eggs (100g) = 13g protein, 1.1g carbs, 11g fats</p>
            <p>• Mix and match foods to hit your daily protein, carbs, and fat goals</p>
            <p>• Weigh your food initially to understand portion sizes</p>
          </CardContent>
        </Card>

        <Tabs defaultValue="proteins" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
            <TabsTrigger value="proteins">Proteins</TabsTrigger>
            <TabsTrigger value="carbs">Carbs</TabsTrigger>
            <TabsTrigger value="fats">Healthy Fats</TabsTrigger>
            <TabsTrigger value="vegetables">Vegetables</TabsTrigger>
          </TabsList>

          <TabsContent value="proteins" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {indianFoodNutrition.proteins.map((food, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{food.icon}</span>
                      {food.name}
                    </CardTitle>
                    <CardDescription>Per {food.per}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-primary">{food.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-accent">{food.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-secondary">{food.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="carbs" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {indianFoodNutrition.carbs.map((food, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{food.icon}</span>
                      {food.name}
                    </CardTitle>
                    <CardDescription>Per {food.per}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-primary">{food.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-accent">{food.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-secondary">{food.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="fats" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {indianFoodNutrition.fats.map((food, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{food.icon}</span>
                      {food.name}
                    </CardTitle>
                    <CardDescription>Per {food.per}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-primary">{food.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-accent">{food.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-secondary">{food.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vegetables" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {indianFoodNutrition.vegetables.map((food, index) => (
                <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{food.icon}</span>
                      {food.name}
                    </CardTitle>
                    <CardDescription>Per {food.per}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-primary">{food.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-accent">{food.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-2">
                        <div className="text-xl font-bold text-secondary">{food.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default NutritionGuide;
