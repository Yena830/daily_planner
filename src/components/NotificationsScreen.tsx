import React from 'react';
import { Clock, Calendar, AlertCircle, CheckCircle, RotateCcw } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export function NotificationsScreen() {
  const notifications = [
    {
      id: 1,
      type: 'reschedule',
      icon: <RotateCcw size={16} />,
      title: 'Schedule Updated',
      message: 'Your 4:00–5:00 PM study session was moved to tomorrow due to a new event.',
      time: '2 min ago',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      id: 2,
      type: 'reminder',
      icon: <Clock size={16} />,
      title: 'Upcoming Task',
      message: 'Project Work starting in 15 minutes (2:00 PM)',
      time: '5 min ago',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600'
    },
    {
      id: 3,
      type: 'deadline',
      icon: <AlertCircle size={16} />,
      title: 'Deadline Approaching',
      message: 'Midterm Exam is in 3 days. Consider adding extra study time.',
      time: '1 hour ago',
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600'
    },
    {
      id: 4,
      type: 'completed',
      icon: <CheckCircle size={16} />,
      title: 'Task Completed',
      message: 'Great job! You completed "Math Assignment" on time.',
      time: '2 hours ago',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600'
    },
    {
      id: 5,
      type: 'suggestion',
      icon: <Calendar size={16} />,
      title: 'AI Suggestion',
      message: 'Based on your energy patterns, morning is your most productive time for studying.',
      time: '3 hours ago',
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600'
    },
    {
      id: 6,
      type: 'reschedule',
      icon: <RotateCcw size={16} />,
      title: 'Schedule Optimized',
      message: 'Your gym session was moved to 6:00 PM for better workout timing.',
      time: '4 hours ago',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      id: 7,
      type: 'reminder',
      icon: <Clock size={16} />,
      title: 'Break Reminder',
      message: 'You\'ve been studying for 2 hours. Time for a 15-minute break!',
      time: '5 hours ago',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600'
    },
    {
      id: 8,
      type: 'completed',
      icon: <CheckCircle size={16} />,
      title: 'Daily Goal Achieved',
      message: 'You\'ve completed 75% of today\'s planned tasks. Keep it up!',
      time: '6 hours ago',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600'
    }
  ];

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'deadline': return 'destructive';
      case 'completed': return 'default';
      case 'reminder': return 'secondary';
      case 'reschedule': return 'outline';
      case 'suggestion': return 'secondary';
      default: return 'outline';
    }
  };

  const getBadgeText = (type: string) => {
    switch (type) {
      case 'deadline': return 'Urgent';
      case 'completed': return 'Success';
      case 'reminder': return 'Reminder';
      case 'reschedule': return 'Updated';
      case 'suggestion': return 'AI Tip';
      default: return 'Info';
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-8">
        <div className="text-center mb-6">
          <div className="text-6xl mb-2">🔔</div>
          <h1 className="text-3xl font-bold text-gray-800">Updates</h1>
          <p className="mt-1 font-medium" style={{color: '#7957ce'}}>AI notifications and schedule changes</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold text-blue-600">3</div>
          <div className="text-xs text-gray-600">Schedule Changes</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold text-green-600">2</div>
          <div className="text-xs text-gray-600">Tasks Completed</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-semibold text-orange-600">1</div>
          <div className="text-xs text-gray-600">Urgent Deadlines</div>
        </Card>
      </div>

      {/* AI Assistant Card */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium">AI</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">Smart Schedule Assistant</p>
            <p className="text-sm text-gray-600">Actively optimizing your day</p>
          </div>
        </div>
        <p className="text-sm text-gray-700">
          I've made 3 adjustments to your schedule today to improve your productivity and reduce stress.
        </p>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card key={notification.id} className={`p-4 ${notification.color}`}>
            <div className="flex items-start space-x-3">
              <div className={`mt-1 ${notification.iconColor}`}>
                {notification.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900 truncate">
                    {notification.title}
                  </h4>
                  <Badge variant={getBadgeVariant(notification.type)} className="text-xs">
                    {getBadgeText(notification.type)}
                  </Badge>
                </div>
                <p className="text-sm text-gray-700 mb-2">
                  {notification.message}
                </p>
                <p className="text-xs text-gray-500">
                  {notification.time}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Settings hint */}
      <Card className="p-4 text-center bg-gray-50">
        <p className="text-sm text-gray-600">
          Manage notification preferences in Settings
        </p>
      </Card>
    </div>
  );
}