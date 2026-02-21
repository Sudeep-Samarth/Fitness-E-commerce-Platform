import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Apple, Loader2, Utensils } from 'lucide-react';

const Diet = () => {
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState('male');
  const [goal, setGoal] = useState('Weight Loss');
  const [preferences, setPreferences] = useState('');
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDietPlan(null); // Clear previous plan

    if (!age || !weight || !height || !gender || !goal) {
      toast.error('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/diet-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ age, weight, height, gender, goal, preferences }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch diet plan');
      }

      const data = await response.json();
      setDietPlan(data);
      toast.success('Diet plan generated successfully!');
    } catch (error) {
      console.error('Error fetching diet plan:', error);
      toast.error(error.message || 'Failed to generate diet plan. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Diet Recommendation</h1>
          <p className="text-lg text-muted-foreground">Get personalized diet plans powered by AI</p>
        </div>

        <Card className="shadow-card mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Apple className="h-6 w-6 text-primary" />
              <CardTitle>Generate Your Personalized Diet Plan</CardTitle>
            </div>
            <CardDescription>
              Fill in your details to get a custom diet recommendation from our AI nutritionist.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g., 30"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="e.g., 70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="e.g., 175"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Fitness Goal</Label>
                <Select value={goal} onValueChange={setGoal}>
                  <SelectTrigger id="goal">
                    <SelectValue placeholder="Select Goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Weight Loss">Weight Loss</SelectItem>
                    <SelectItem value="Muscle Gain">Muscle Gain</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferences">Dietary Preferences/Restrictions (Optional)</Label>
                <Textarea
                  id="preferences"
                  placeholder="e.g., Vegetarian, no nuts, high protein, gluten-free"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full bg-gradient-primary" disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Utensils className="mr-2 h-4 w-4" />
                )}
                {loading ? 'Generating Plan...' : 'Get Diet Plan'}
              </Button>
            </form>

            {dietPlan && (
              <div className="mt-8 p-6 bg-secondary/20 rounded-lg animate-fade-in">
                <h3 className="text-2xl font-bold text-foreground mb-4">Your Personalized Diet Plan</h3>
                <p className="text-muted-foreground mb-4">{dietPlan.summary}</p>
                <p className="text-lg font-semibold text-primary mb-6">Daily Calories Goal: {dietPlan.daily_calories_goal}</p>

                <div className="space-y-6">
                  {Object.entries(dietPlan.meals).map(([mealName, mealDetails]) => (
                    <Card key={mealName} className="shadow-soft">
                      <CardHeader>
                        <CardTitle className="capitalize">{mealName}</CardTitle>
                        <CardDescription>{mealDetails.name}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>{mealDetails.description}</p>
                        <p className="text-sm text-muted-foreground mt-2">Calories: {mealDetails.calories}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Diet;