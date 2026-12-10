import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import UserForm, { UserData } from "@/components/UserForm";
import Dashboard from "@/components/Dashboard";
import WorkoutPlan from "@/components/WorkoutPlan";
import DietPlan from "@/components/DietPlan";
import HydrationTracker from "@/components/HydrationTracker";
import CardioSection from "@/components/CardioSection";
import NutritionGuide from "@/components/NutritionGuide";
import Footer from "@/components/Footer";

const Index = () => {
  const [currentSection, setCurrentSection] = useState("home");
  const [userData, setUserData] = useState<UserData | null>(null);

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    setCurrentSection("dashboard");
  };

  const handleNavigate = (section: string) => {
    if (section === "form" || section === "dashboard") {
      setCurrentSection(userData ? "dashboard" : "form");
    } else {
      setCurrentSection(section);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderSection = () => {
    switch (currentSection) {
      case "home":
        return <Hero onGetStarted={() => setCurrentSection("form")} />;
      case "form":
        return <UserForm onSubmit={handleFormSubmit} />;
      case "dashboard":
        return userData ? <Dashboard userData={userData} onNavigate={handleNavigate} /> : <Hero onGetStarted={() => setCurrentSection("form")} />;
      case "workouts":
        return userData ? <WorkoutPlan workoutLocation={userData.workoutLocation} /> : <Hero onGetStarted={() => setCurrentSection("form")} />;
      case "diet":
        return userData ? <DietPlan userData={userData} /> : <Hero onGetStarted={() => setCurrentSection("form")} />;
      case "hydration":
        return userData ? <HydrationTracker userData={userData} /> : <Hero onGetStarted={() => setCurrentSection("form")} />;
      case "cardio":
        return <CardioSection />;
      case "nutrition":
        return <NutritionGuide />;
      default:
        return <Hero onGetStarted={() => setCurrentSection("form")} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onNavigate={handleNavigate} currentSection={currentSection} />
      <main className="pt-16">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
