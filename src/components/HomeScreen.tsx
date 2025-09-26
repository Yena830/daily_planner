import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Edit, Plus } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { planDay } from '../services/scheduler';
import { db } from '../stores/db';
import { generateDailyPlan } from '../services/ai';

interface HomeScreenProps {
  onAddTask: () => void;
}

export function HomeScreen({ onAddTask }: HomeScreenProps) {
  const [checkedIn, setCheckedIn] = useState(false);
  const [streakDays, setStreakDays] = useState(7);
  const completionPercentage = 67;
  
  const handleCheckIn = () => {
    setCheckedIn(true);
    setStreakDays(prev => prev + 1);
  };
  
  const tasks = [
    {
      id: 1,
      title: "Math Assignment",
      time: "9:00 - 11:00",
      type: "study",
      completed: true,
      description: "Complete calculus problems 1-15"
    },
    {
      id: 2,
      title: "Physics Class",
      time: "11:30 - 12:30",
      type: "class",
      completed: true,
      description: "Quantum mechanics lecture"
    },
    {
      id: 3,
      title: "Lunch Break",
      time: "12:30 - 13:30",
      type: "lifestyle",
      completed: true,
      description: "Healthy meal time"
    },
    {
      id: 4,
      title: "Project Work",
      time: "14:00 - 15:30",
      type: "study",
      completed: false,
      description: "Work on AI research project"
    },
    {
      id: 5,
      title: "Team Meeting",
      time: "16:00 - 17:00",
      type: "event",
      completed: false,
      description: "Weekly project standup"
    },
    {
      id: 6,
      title: "Gym Session",
      time: "18:00 - 19:00",
      type: "lifestyle",
      completed: false,
      description: "Cardio and strength training"
    },
    {
      id: 7,
      title: "Evening Study",
      time: "20:00 - 22:00",
      type: "study",
      completed: false,
      description: "Review notes and prepare for tomorrow"
    }
  ];

  const today = useMemo(() => new Date().toISOString().slice(0,10), []);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [aiPlan, setAiPlan] = useState<Array<{
    id: string;
    start: string;
    end: string;
    title: string;
    category: string;
    taskId?: string;
  }>>([]);

  const handleReplan = async () => {
    // Sample tasks with DDLs for AI planning
    const demoTasks = [
      { 
        id: 't1', 
        title: 'Complete Math Assignment', 
        category: 'study', 
        priority: 1, 
        estimatedHours: 2, 
        hardDeadlineAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
        status: 'todo', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      },
      { 
        id: 't2', 
        title: 'Prepare Project Presentation', 
        category: 'project', 
        priority: 1, 
        estimatedHours: 3, 
        hardDeadlineAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
        status: 'todo', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      },
      { 
        id: 't3', 
        title: 'Review Physics Notes', 
        category: 'study', 
        priority: 2, 
        estimatedHours: 1.5, 
        softDeadlineAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        status: 'todo', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      },
      { 
        id: 't4', 
        title: 'Gym Workout', 
        category: 'life', 
        priority: 3, 
        estimatedHours: 1, 
        status: 'todo', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      }
    ];

    try {
      const result = await generateDailyPlan(demoTasks, today);
      setAiSummary(result.summary);
      setAiPlan(result.blocks);
    } catch (error) {
      console.error('Failed to generate AI plan:', error);
      setAiSummary('AI planning failed, using fallback');
    }
  };

  useEffect(() => { handleReplan(); }, []);

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'study': return '#7957ce';
      case 'class': return '#22c55e'; 
      case 'event': return '#f97316';
      case 'lifestyle': return '#ec4899';
      case 'life': return '#ec4899';
      case 'project': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getTaskEmoji = (type: string) => {
    switch (type) {
      case 'study': return '📚';
      case 'class': return '🎓';
      case 'event': return '🎉';
      case 'lifestyle': return '💪';
      case 'life': return '💪';
      case 'project': return '🚀';
      default: return '📝';
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'study': return '📚';
      case 'class': return '🎓';
      case 'event': return '��';
      case 'lifestyle': return '💪';
      default: return '📋';
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-8 text-center">
        <div className="mb-4">
          <div className="text-6xl mb-2">🗓️</div>
          <h1 className="text-3xl font-bold text-gray-800">Today's Schedule</h1>
          <p className="mt-1 font-medium" style={{color: '#7957ce'}}>Monday, September 22</p>
        </div>
      </div>

      {/* Daily Check-in Card */}
      {!checkedIn ? (
        <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
          <div className="text-center">
            <div className="text-4xl mb-3">📅</div>
            <h3 className="font-bold text-gray-800 text-lg mb-2">Ready to start your day?</h3>
            <p className="text-gray-600 mb-4">Check in to maintain your {streakDays}-day streak! 🔥</p>
            <Button 
              onClick={handleCheckIn}
              className="w-full h-12 rounded-2xl font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300"
              style={{backgroundColor: '#7957ce'}}
            >
              ✨ Check In Today
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6 border-0 shadow-xl rounded-3xl border-2" style={{backgroundColor: '#ede8f5', borderColor: '#7957ce'}}>
          <div className="text-center">
            <div className="text-4xl mb-3 animate-bounce">🎉</div>
            <h3 className="font-bold text-gray-800 text-lg mb-2">Great job checking in!</h3>
            <p className="font-medium mb-2" style={{color: '#7957ce'}}>Your streak is now {streakDays} days! 🔥</p>
            <p className="text-gray-600 text-sm">Keep it up! You're building amazing habits!</p>
          </div>
        </Card>
      )}

      {/* AI Summary Card */}
      <Card className="p-6 border-0 shadow-xl rounded-3xl relative overflow-hidden" style={{backgroundColor: '#7957ce'}}>
        <div className="absolute top-2 right-2">
          <div className="text-3xl animate-bounce">🤖</div>
        </div>
        <div className="relative">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-gray-800 font-bold text-lg">AI</span>
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">Smart Plan for Today!</h3>
              <p className="text-purple-100 text-sm">Optimized for your success 🎯</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
            <p className="text-white font-medium text-center">
              {aiSummary || 'AI 正在生成今日摘要…'}
            </p>
          </div>
          <div className="flex space-x-2">
            <Button size="sm" className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold rounded-2xl" onClick={handleReplan}>
              <RotateCcw size={14} className="mr-1" />
              Re-plan
            </Button>
            <Button size="sm" className="flex-1 bg-white/20 hover:bg-white/30 text-white font-bold rounded-2xl border border-white/30">
              <Edit size={14} className="mr-1" />
              Modify
            </Button>
          </div>
        </div>
      </Card>

      {/* Progress Ring */}
      <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-2xl">🎯</span>
              <p className="font-bold text-gray-800 text-lg">Daily Progress</p>
            </div>
            <p className="font-bold text-xl" style={{color: '#7957ce'}}>{Math.round(completionPercentage)}% completed</p>
            <p className="text-gray-500 text-sm">Keep going! You're doing great! 🌟</p>
          </div>
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
              <circle 
                cx="18" 
                cy="18" 
                r="16" 
                fill="none" 
                stroke="#ede8f5" 
                strokeWidth="4"
              />
              <circle 
                cx="18" 
                cy="18" 
                r="16" 
                fill="none" 
                stroke="#7957ce" 
                strokeWidth="4"
                strokeDasharray={`${completionPercentage} ${100 - completionPercentage}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-bold text-gray-800 text-lg">{Math.round(completionPercentage)}%</span>
            </div>
          </div>
        </div>
      </Card>

      {/* AI-Generated Timeline */}
      <div className="space-y-4">
        {aiPlan.length > 0 ? (
          aiPlan.map((block, index) => (
            <Card key={block.id} className="p-6 bg-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-3xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-5" style={{backgroundColor: getTaskColor(block.category)}}></div>
              <div className="absolute top-4 left-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white" style={{backgroundColor: getTaskColor(block.category)}}>
                  <span className="text-xl">{getTaskEmoji(block.category)}</span>
                </div>
              </div>
              <div className="ml-16 relative">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-bold text-gray-800 text-lg">{block.title}</h3>
                      <div className="bg-blue-100 rounded-full p-1">
                        <span className="text-blue-600 text-sm">AI</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-3">AI-generated schedule block</p>
                    <div className="flex items-center space-x-2">
                      <div className="bg-yellow-100 px-3 py-1 rounded-full">
                        <span className="text-yellow-700 font-medium text-sm">⏰ {block.start} - {block.end}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          tasks.map((task, index) => (
            <Card key={task.id} className={`p-6 bg-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-3xl relative overflow-hidden ${task.completed ? 'opacity-75' : ''}`}>
              <div className="absolute inset-0 opacity-5" style={{backgroundColor: getTaskColor(task.type)}}></div>
              <div className="absolute top-4 left-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white" style={{backgroundColor: getTaskColor(task.type)}}>
                  <span className="text-xl">{getTaskEmoji(task.type)}</span>
                </div>
              </div>
              <div className="ml-16 relative">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-bold text-gray-800 text-lg">{task.title}</h3>
                      {task.completed && (
                        <div className="bg-green-100 rounded-full p-1">
                          <span className="text-green-600 text-lg">✓</span>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 mb-3">{task.description}</p>
                    <div className="flex items-center space-x-2">
                      <div className="bg-yellow-100 px-3 py-1 rounded-full">
                        <span className="text-yellow-700 font-medium text-sm">⏰ {task.time}</span>
                      </div>
                      {!task.completed && (
                        <div className="px-3 py-1 rounded-full" style={{backgroundColor: '#ede8f5'}}>
                          <span className="font-medium text-sm" style={{color: '#7957ce'}}>🎯 Ready</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4">
        <Button 
          onClick={onAddTask}
          className="w-16 h-16 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-4 border-white"
          style={{backgroundColor: '#fbbf24'}}
        >
          <Plus size={28} className="text-white" />
        </Button>
      </div>
    </div>
  );
}