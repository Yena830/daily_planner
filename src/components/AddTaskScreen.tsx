import React, { useState } from 'react';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface AddTaskScreenProps {
  onBack: () => void;
}

export function AddTaskScreen({ onBack }: AddTaskScreenProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [taskType, setTaskType] = useState('');
  const [autoSchedule, setAutoSchedule] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = () => {
    if (taskTitle && duration && taskType) {
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
        onBack();
      }, 2000);
    }
  };

  if (showConfirmation) {
    return (
      <div className="p-4 h-screen flex items-center justify-center">
        <Card className="p-6 text-center bg-green-50 border-green-200">
          <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-white text-2xl">✓</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Task Scheduled!</h3>
          <p className="text-gray-700 text-sm">
            AI scheduled "{taskTitle}" at 4:00–5:00 PM
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="pt-8">
        <div className="flex items-center space-x-3 mb-6">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-2 text-gray-700 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1 text-center">
            <div className="text-5xl mb-2">✨</div>
            <h1 className="text-3xl font-bold text-gray-800">Add New Task</h1>
            <p className="font-medium" style={{color: '#7957ce'}}>Let's plan something awesome!</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-6">
        <Card className="p-6 space-y-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              placeholder="e.g., Finish essay, Club meeting"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Task Type</Label>
            <Select value={taskType} onValueChange={setTaskType}>
              <SelectTrigger>
                <SelectValue placeholder="Select task type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="study">📚 Study</SelectItem>
                <SelectItem value="class">🎓 Class</SelectItem>
                <SelectItem value="event">📅 Event</SelectItem>
                <SelectItem value="lifestyle">💪 Lifestyle</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <div className="flex space-x-2">
              <div className="flex-1">
                <Input
                  id="duration"
                  placeholder="e.g., 2 hours"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
              <Button variant="outline" size="sm" className="px-3">
                <Clock size={16} />
              </Button>
            </div>
            <p className="text-xs text-gray-500">Or specify exact time slot</p>
          </div>

          <div className="flex items-center justify-between p-5 rounded-3xl" style={{backgroundColor: '#7957ce'}}>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <p className="font-bold text-white text-lg">AI Auto-schedule</p>
                <p className="text-purple-100">Let AI find the perfect time! ✨</p>
              </div>
            </div>
            <Switch
              checked={autoSchedule}
              onCheckedChange={setAutoSchedule}
            />
          </div>
        </Card>

        {/* Suggested Time Slot (when AI is enabled) */}
        {autoSchedule && taskTitle && duration && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar size={16} className="text-green-600" />
              <span className="font-medium text-green-800">Suggested Time Slot</span>
            </div>
            <p className="text-green-700">4:00 PM - 5:00 PM today</p>
            <p className="text-sm text-green-600 mt-1">
              Optimal time based on your schedule and energy levels
            </p>
          </Card>
        )}

        {/* Quick Add Suggestions */}
        <Card className="p-4">
          <h4 className="font-medium text-gray-900 mb-3">Quick Add</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start h-auto p-3"
              onClick={() => {
                setTaskTitle('Study Session');
                setTaskType('study');
                setDuration('2 hours');
              }}
            >
              <div className="text-left">
                <p className="font-medium">📚 Study Session</p>
                <p className="text-xs text-gray-500">2 hours</p>
              </div>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start h-auto p-3"
              onClick={() => {
                setTaskTitle('Exercise');
                setTaskType('lifestyle');
                setDuration('1 hour');
              }}
            >
              <div className="text-left">
                <p className="font-medium">💪 Exercise</p>
                <p className="text-xs text-gray-500">1 hour</p>
              </div>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start h-auto p-3"
              onClick={() => {
                setTaskTitle('Break Time');
                setTaskType('lifestyle');
                setDuration('30 minutes');
              }}
            >
              <div className="text-left">
                <p className="font-medium">☕ Break Time</p>
                <p className="text-xs text-gray-500">30 min</p>
              </div>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start h-auto p-3"
              onClick={() => {
                setTaskTitle('Meeting');
                setTaskType('event');
                setDuration('1 hour');
              }}
            >
              <div className="text-left">
                <p className="font-medium">📅 Meeting</p>
                <p className="text-xs text-gray-500">1 hour</p>
              </div>
            </Button>
          </div>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full h-16 shadow-2xl rounded-3xl font-bold text-lg border-4 border-white text-gray-800"
          style={{backgroundColor: '#fbbf24'}}
          disabled={!taskTitle || !duration || !taskType}
        >
          🎯 Add Task
        </Button>
      </div>
    </div>
  );
}