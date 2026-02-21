
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator as CalcIcon, Activity } from 'lucide-react';

const Calculator = () => {
  // BMI Calculator State
  const [heightValue, setHeightValue] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);

  // Calorie Calculator State
  const [age, setAge] = useState('');
  const [calorieWeight, setCalorieWeight] = useState('');
  const [calorieHeight, setCalorieHeight] = useState('');
  const [calorieHeightUnit, setCalorieHeightUnit] = useState('cm');
  const [gender, setGender] = useState('male');
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [calories, setCalories] = useState(null);

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    let heightNum = parseFloat(heightValue);

    if (!weightNum || !heightNum) return;

    // Convert height to meters
    if (heightUnit === 'cm') {
      heightNum = heightNum / 100;
    } else if (heightUnit === 'ft') {
      heightNum = heightNum * 0.3048;
    } else if (heightUnit === 'in') {
      heightNum = heightNum * 0.0254;
    }

    const bmiValue = weightNum / (heightNum * heightNum);
    setBmi(parseFloat(bmiValue.toFixed(1)));
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-500' };
    if (bmi < 25) return { category: 'Normal weight', color: 'text-green-500' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-500' };
    return { category: 'Obese', color: 'text-red-500' };
  };

  const calculateCalories = () => {
    const ageNum = parseInt(age);
    const weightNum = parseFloat(calorieWeight);
    let heightNum = parseFloat(calorieHeight);

    if (!ageNum || !weightNum || !heightNum) return;

    // Convert height to cm
    if (calorieHeightUnit === 'm') {
      heightNum = heightNum * 100;
    } else if (calorieHeightUnit === 'ft') {
      heightNum = heightNum * 30.48;
    } else if (calorieHeightUnit === 'in') {
      heightNum = heightNum * 2.54;
    }

    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    // Activity multiplier
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };

    const totalCalories = bmr * activityMultipliers[activityLevel];
    setCalories(Math.round(totalCalories));
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Health Calculators</h1>
          <p className="text-lg text-muted-foreground">Calculate your BMI and daily calorie needs</p>
        </div>

        <Tabs defaultValue="bmi" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="bmi">BMI Calculator</TabsTrigger>
            <TabsTrigger value="calorie">Calorie Calculator</TabsTrigger>
          </TabsList>

          <TabsContent value="bmi">
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CalcIcon className="h-6 w-6 text-primary" />
                  <CardTitle>BMI Calculator</CardTitle>
                </div>
                <CardDescription>
                  Calculate your Body Mass Index to understand your weight status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height</Label>
                    <div className="flex gap-2">
                      <Input
                        id="height"
                        type="number"
                        placeholder="Enter height"
                        value={heightValue}
                        onChange={(e) => setHeightValue(e.target.value)}
                        className="flex-1"
                      />
                      <Select value={heightUnit} onValueChange={setHeightUnit}>
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="m">m</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                          <SelectItem value="in">in</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="Enter weight in kg"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculateBMI} className="w-full bg-gradient-primary">
                  Calculate BMI
                </Button>

                {bmi !== null && (
                  <div className="mt-6 p-6 bg-secondary/20 rounded-lg animate-fade-in">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">{bmi}</div>
                      <div className={`text-xl font-semibold ${getBMICategory(bmi).color}`}>
                        {getBMICategory(bmi).category}
                      </div>
                      <div className="mt-4 text-sm text-muted-foreground">
                        <p className="mb-2">BMI Categories:</p>
                        <p>Underweight: BMI &lt; 18.5</p>
                        <p>Normal: BMI 18.5 - 24.9</p>
                        <p>Overweight: BMI 25 - 29.9</p>
                        <p>Obese: BMI ≥ 30</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calorie">
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Activity className="h-6 w-6 text-primary" />
                  <CardTitle>Calorie Calculator</CardTitle>
                </div>
                <CardDescription>
                  Calculate your daily calorie needs based on your activity level
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="calorie-height">Height</Label>
                    <div className="flex gap-2">
                      <Input
                        id="calorie-height"
                        type="number"
                        placeholder="Enter height"
                        value={calorieHeight}
                        onChange={(e) => setCalorieHeight(e.target.value)}
                        className="flex-1"
                      />
                      <Select value={calorieHeightUnit} onValueChange={setCalorieHeightUnit}>
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="m">m</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                          <SelectItem value="in">in</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="calorie-weight">Weight (kg)</Label>
                    <Input
                      id="calorie-weight"
                      type="number"
                      placeholder="Enter weight in kg"
                      value={calorieWeight}
                      onChange={(e) => setCalorieWeight(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activity">Activity Level</Label>
                    <Select value={activityLevel} onValueChange={setActivityLevel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                        <SelectItem value="light">Light (exercise 1-3 days/week)</SelectItem>
                        <SelectItem value="moderate">Moderate (exercise 3-5 days/week)</SelectItem>
                        <SelectItem value="active">Active (exercise 6-7 days/week)</SelectItem>
                        <SelectItem value="veryActive">Very Active (intense exercise daily)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={calculateCalories} className="w-full bg-gradient-primary">
                  Calculate Calories
                </Button>

                {calories !== null && (
                  <div className="mt-6 p-6 bg-secondary/20 rounded-lg animate-fade-in">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">{calories}</div>
                      <div className="text-xl font-semibold text-foreground mb-4">
                        Calories per day
                      </div>
                      <div className="text-sm text-muted-foreground space-y-2">
                        <p>This is your estimated daily calorie needs to maintain your current weight.</p>
                        <div className="mt-4 grid grid-cols-1 gap-2 text-left">
                          <p>• To lose weight: Reduce by 300-500 calories</p>
                          <p>• To gain weight: Increase by 300-500 calories</p>
                          <p>• To maintain: Stick to {calories} calories</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Calculator;
