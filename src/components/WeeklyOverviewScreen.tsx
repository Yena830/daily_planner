import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

export function WeeklyOverviewScreen() {
  const [currentWeek, setCurrentWeek] = useState(0);

  const weekData = [
    {
      date: 'Mon 22',
      tasks: [
        { title: 'Math Assignment', type: 'study', completed: true },
        { title: 'Physics Class', type: 'class', completed: true },
        { title: 'Project Work', type: 'study', completed: false },
        { title: 'Gym Session', type: 'lifestyle', completed: false }
      ]
    },
    {
      date: 'Tue 23',
      tasks: [
        { title: 'Chemistry Lab', type: 'class', completed: false },
        { title: 'Essay Writing', type: 'study', completed: false },
        { title: 'Team Meeting', type: 'event', completed: false }
      ]
    },
    {
      date: 'Wed 24',
      tasks: [
        { title: 'Midterm Exam', type: 'class', completed: false, urgent: true },
        { title: 'Study Group', type: 'study', completed: false },
        { title: 'Workout', type: 'lifestyle', completed: false }
      ]
    },
    {
      date: 'Thu 25',
      tasks: [
        { title: 'Project Presentation', type: 'event', completed: false, deadline: true },
        { title: 'Research', type: 'study', completed: false },
        { title: 'Yoga Class', type: 'lifestyle', completed: false }
      ]
    },
    {
      date: 'Fri 26',
      tasks: [
        { title: 'Code Review', type: 'study', completed: false },
        { title: 'Club Event', type: 'event', completed: false },
        { title: 'Social Hour', type: 'lifestyle', completed: false }
      ]
    },
    {
      date: 'Sat 27',
      tasks: [
        { title: 'Weekend Study', type: 'study', completed: false },
        { title: 'Family Time', type: 'lifestyle', completed: false }
      ]
    },
    {
      date: 'Sun 28',
      tasks: [
        { title: 'Meal Prep', type: 'lifestyle', completed: false },
        { title: 'Week Planning', type: 'lifestyle', completed: false }
      ]
    }
  ];

  const goals = [
    { title: 'Complete Midterm Studies', progress: 75, daysLeft: 2, color: 'bg-red-500' },
    { title: 'Fitness Goal (5 workouts)', progress: 60, daysLeft: 5, color: 'bg-purple-500' },
    { title: 'Project Milestone', progress: 85, daysLeft: 3, color: 'bg-blue-500' }
  ];

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'study': return 'bg-blue-500';
      case 'class': return 'bg-green-500';
      case 'event': return 'bg-orange-500';
      case 'lifestyle': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const completedTasks = weekData.reduce((total, day) => 
    total + day.tasks.filter(task => task.completed).length, 0
  );
  const totalTasks = weekData.reduce((total, day) => total + day.tasks.length, 0);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-8">
        <div className="text-center mb-6">
          <div className="text-6xl mb-2">📅</div>
          <h1 className="text-3xl font-bold text-gray-800">Weekly Overview</h1>
          <p className="font-medium" style={{color: '#7957ce'}}>Your week at a glance</p>
        </div>
        <div className="flex items-center justify-center space-x-4 mb-4">
          <Button variant="ghost" size="sm" onClick={() => setCurrentWeek(currentWeek - 1)} className="text-gray-700 hover:bg-gray-100 rounded-full p-3">
            <ChevronLeft size={20} />
          </Button>
          <div className="bg-white px-4 py-2 rounded-full shadow-lg border-2" style={{borderColor: '#ede8f5'}}>
            <span className="font-bold text-gray-800">Week {currentWeek}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setCurrentWeek(currentWeek + 1)} className="text-gray-700 hover:bg-gray-100 rounded-full p-3">
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      {/* Urgent Deadlines Alert */}
      <Card className="p-6 bg-gradient-to-r from-red-400 to-orange-500 border-0 shadow-xl rounded-3xl border-4 border-white">
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-4xl">⚠️</span>
          <div>
            <h3 className="font-bold text-white text-lg">Urgent Deadlines!</h3>
            <p className="text-red-100">Don't forget these important dates</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 border border-white/30">
            <p className="text-white font-bold">🔥 3 days left until Midterm Exam</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 border border-white/30">
            <p className="text-white font-bold">⚡ 2 days left until Project Presentation</p>
          </div>
        </div>
      </Card>

      {/* Week Progress */}
      <Card className="p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-medium text-gray-900">Week Progress</h3>
          <span className="text-sm text-gray-600">
            {completedTasks}/{totalTasks} tasks completed
          </span>
        </div>
        <Progress value={(completedTasks / totalTasks) * 100} className="h-2" />
      </Card>

      {/* Long-term Goals */}
      <Card className="p-4">
        <h3 className="font-medium text-gray-900 mb-4">Long-term Goals</h3>
        <div className="space-y-4">
          {goals.map((goal, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-800">{goal.title}</span>
                <span className="text-xs text-gray-500">{goal.daysLeft} days left</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${goal.color}`}
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
              <span className="text-xs text-gray-600">{goal.progress}% complete</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Weekly Calendar */}
      <div className="space-y-3">
        {weekData.map((day, dayIndex) => (
          <Card key={dayIndex} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">{day.date}</h4>
              <span className="text-xs text-gray-500">
                {day.tasks.filter(t => t.completed).length}/{day.tasks.length} done
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1">
              {day.tasks.map((task, taskIndex) => (
                <div key={taskIndex} className="relative">
                  <div 
                    className={`w-6 h-6 rounded ${getTaskColor(task.type)} ${
                      task.completed ? 'opacity-50' : ''
                    } ${task.urgent ? 'ring-2 ring-red-500' : ''} ${
                      task.deadline ? 'ring-2 ring-orange-500' : ''
                    }`}
                    title={task.title}
                  />
                  {task.completed && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1">
              {day.tasks.filter(task => task.urgent || task.deadline).map((task, taskIndex) => (
                <div key={taskIndex} className="text-xs text-gray-600 flex items-center space-x-1">
                  {task.urgent && <span className="text-red-500">🔴</span>}
                  {task.deadline && <span className="text-orange-500">⏰</span>}
                  <span>{task.title}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Legend */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-3">Legend</h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Study</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Classes</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>Events</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span>Lifestyle</span>
          </div>
        </div>
      </Card>
    </div>
  );
}