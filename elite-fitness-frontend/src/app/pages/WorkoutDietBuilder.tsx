import { useState } from 'react';
import { Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { Dumbbell, Plus, Clock, Flame, X, Apple } from 'lucide-react';

export function WorkoutDietBuilder() {
  const [activeTab, setActiveTab] = useState<'workout' | 'diet'>('workout');

  const exerciseCategories = ['Strength', 'Cardio', 'Flexibility', 'Core'];
  const exercises = [
    { name: 'Bench Press', category: 'Strength', sets: '4', reps: '8-10', rest: '90s' },
    { name: 'Squats', category: 'Strength', sets: '4', reps: '10-12', rest: '90s' },
    { name: 'Running', category: 'Cardio', duration: '30 min', calories: '350' },
    { name: 'Plank', category: 'Core', duration: '3x60s', rest: '30s' },
  ];

  const meals = [
    { name: 'Grilled Chicken Salad', calories: 450, protein: 45, carbs: 25, fat: 15, time: 'Lunch' },
    { name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 55, fat: 8, time: 'Breakfast' },
    { name: 'Salmon & Vegetables', calories: 520, protein: 48, carbs: 30, fat: 22, time: 'Dinner' },
  ];

  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);
  const [selectedMeals, setSelectedMeals] = useState<string[]>([]);

  const toggleExercise = (name: string) => {
    setSelectedExercises(prev =>
      prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
    );
  };

  const toggleMeal = (name: string) => {
    setSelectedMeals(prev =>
      prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1e2a3a] mb-2">Plan Builder</h1>
              <p className="text-[#5a6675]">Create custom workouts and meal plans</p>
            </div>
            <Link to="/member" className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
              Dashboard
            </Link>
          </div>
        </div>

        {/* Tab Switcher */}
        <GlassCard className="p-2 inline-flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('workout')}
            className={`px-6 py-3 rounded-full transition-all ${
              activeTab === 'workout'
                ? 'bg-[#1e2a3a] text-white'
                : 'text-[#2a3240] hover:bg-white/30'
            }`}
          >
            <Dumbbell className="w-5 h-5 inline mr-2" />
            Workout Plan
          </button>
          <button
            onClick={() => setActiveTab('diet')}
            className={`px-6 py-3 rounded-full transition-all ${
              activeTab === 'diet'
                ? 'bg-[#1e2a3a] text-white'
                : 'text-[#2a3240] hover:bg-white/30'
            }`}
          >
            <Apple className="w-5 h-5 inline mr-2" />
            Diet Plan
          </button>
        </GlassCard>

        {activeTab === 'workout' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Exercise Library */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Exercise Library</h2>
                
                {/* Categories */}
                <div className="flex gap-2 mb-6 flex-wrap">
                  {exerciseCategories.map((category) => (
                    <button
                      key={category}
                      className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#2a3240] hover:bg-white/50 transition-all text-sm"
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Exercise List */}
                <div className="space-y-3">
                  {exercises.map((exercise) => (
                    <div
                      key={exercise.name}
                      className={`p-4 rounded-xl transition-all cursor-pointer ${
                        selectedExercises.includes(exercise.name)
                          ? 'bg-[#6b9080]/20 border-2 border-[#6b9080]'
                          : 'bg-white/30 hover:bg-white/40'
                      }`}
                      onClick={() => toggleExercise(exercise.name)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#2a3240] mb-1">{exercise.name}</h3>
                          <div className="flex gap-4 text-sm text-[#5a6675]">
                            {exercise.sets && <span>Sets: {exercise.sets}</span>}
                            {exercise.reps && <span>Reps: {exercise.reps}</span>}
                            {exercise.duration && <span>Duration: {exercise.duration}</span>}
                            {exercise.rest && <span>Rest: {exercise.rest}</span>}
                          </div>
                        </div>
                        <button
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            selectedExercises.includes(exercise.name)
                              ? 'bg-[#6b9080] text-white'
                              : 'bg-white/40 text-[#8b95a5]'
                          }`}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Current Workout Plan */}
            <div>
              <GlassCard className="p-6 sticky top-6">
                <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Your Workout</h2>
                
                {selectedExercises.length === 0 ? (
                  <div className="text-center py-12">
                    <Dumbbell className="w-12 h-12 mx-auto mb-4 text-[#8b95a5]" />
                    <p className="text-[#8b95a5]">Add exercises to build your workout</p>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    {selectedExercises.map((exerciseName, index) => (
                      <div key={exerciseName} className="flex items-center gap-3 p-3 rounded-xl bg-white/30">
                        <span className="w-6 h-6 rounded-full bg-[#6b9080] text-white flex items-center justify-center text-sm">
                          {index + 1}
                        </span>
                        <span className="flex-1 text-[#2a3240] font-medium text-sm">{exerciseName}</span>
                        <button
                          onClick={() => toggleExercise(exerciseName)}
                          className="w-6 h-6 rounded-full bg-white/40 hover:bg-[#d65a5a]/20 text-[#8b95a5] hover:text-[#d65a5a] transition-all flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {selectedExercises.length > 0 && (
                  <>
                    <div className="mb-6 p-4 rounded-xl bg-white/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#5a6675]">Total Exercises</span>
                        <span className="font-semibold text-[#2a3240]">{selectedExercises.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#5a6675]">Est. Duration</span>
                        <span className="font-semibold text-[#2a3240]">{selectedExercises.length * 15} min</span>
                      </div>
                    </div>
                    
                    <button className="w-full py-3 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all">
                      Save Workout
                    </button>
                  </>
                )}
              </GlassCard>
            </div>
          </div>
        )}

        {activeTab === 'diet' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Meal Library */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Meal Library</h2>
                
                <div className="space-y-3">
                  {meals.map((meal) => (
                    <div
                      key={meal.name}
                      className={`p-4 rounded-xl transition-all cursor-pointer ${
                        selectedMeals.includes(meal.name)
                          ? 'bg-[#6b9080]/20 border-2 border-[#6b9080]'
                          : 'bg-white/30 hover:bg-white/40'
                      }`}
                      onClick={() => toggleMeal(meal.name)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-[#2a3240] mb-1">{meal.name}</h3>
                          <span className="text-xs px-3 py-1 rounded-full bg-white/40 text-[#5a6675]">
                            {meal.time}
                          </span>
                        </div>
                        <button
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            selectedMeals.includes(meal.name)
                              ? 'bg-[#6b9080] text-white'
                              : 'bg-white/40 text-[#8b95a5]'
                          }`}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-3">
                        <div className="text-center p-2 rounded-lg bg-white/30">
                          <Flame className="w-4 h-4 mx-auto mb-1 text-[#d4a373]" />
                          <p className="text-xs text-[#5a6675]">{meal.calories} cal</p>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-white/30">
                          <p className="text-sm font-semibold text-[#2a3240]">{meal.protein}g</p>
                          <p className="text-xs text-[#5a6675]">Protein</p>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-white/30">
                          <p className="text-sm font-semibold text-[#2a3240]">{meal.carbs}g</p>
                          <p className="text-xs text-[#5a6675]">Carbs</p>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-white/30">
                          <p className="text-sm font-semibold text-[#2a3240]">{meal.fat}g</p>
                          <p className="text-xs text-[#5a6675]">Fat</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Current Diet Plan */}
            <div>
              <GlassCard className="p-6 sticky top-6">
                <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Your Diet Plan</h2>
                
                {selectedMeals.length === 0 ? (
                  <div className="text-center py-12">
                    <Apple className="w-12 h-12 mx-auto mb-4 text-[#8b95a5]" />
                    <p className="text-[#8b95a5]">Add meals to build your diet plan</p>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    {selectedMeals.map((mealName) => {
                      const meal = meals.find(m => m.name === mealName);
                      return (
                        <div key={mealName} className="p-3 rounded-xl bg-white/30">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[#2a3240] font-medium text-sm">{mealName}</span>
                            <button
                              onClick={() => toggleMeal(mealName)}
                              className="w-6 h-6 rounded-full bg-white/40 hover:bg-[#d65a5a]/20 text-[#8b95a5] hover:text-[#d65a5a] transition-all flex items-center justify-center"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#5a6675]">{meal?.calories} calories</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {selectedMeals.length > 0 && (
                  <>
                    <div className="mb-6 p-4 rounded-xl bg-white/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#5a6675]">Total Calories</span>
                        <span className="font-semibold text-[#2a3240]">
                          {meals.filter(m => selectedMeals.includes(m.name)).reduce((sum, m) => sum + m.calories, 0)} cal
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#5a6675]">Protein</span>
                        <span className="font-semibold text-[#2a3240]">
                          {meals.filter(m => selectedMeals.includes(m.name)).reduce((sum, m) => sum + m.protein, 0)}g
                        </span>
                      </div>
                    </div>
                    
                    <button className="w-full py-3 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all">
                      Save Diet Plan
                    </button>
                  </>
                )}
              </GlassCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
