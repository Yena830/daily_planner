import React from 'react';
import { Settings, Trophy, Target, TrendingUp, Calendar, Clock, Zap, Award, Star, Flame, LogOut } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { useAuth } from '../contexts/AuthContext';

export function ProfileScreen() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };
  const stats = [
    { label: 'Tasks Completed', value: '127', emoji: '🏆', bg: '#fef3cd' },
    { label: 'Streak Days', value: '7', emoji: '🔥', bg: '#fee2e2' },
    { label: 'Focus Hours', value: '89', emoji: '⏰', bg: '#ede8f5' },
    { label: 'Goals Achieved', value: '12', emoji: '🎯', bg: '#dcfce7' }
  ];

  const achievements = [
    { title: 'Early Bird', description: '10 tasks completed before 9 AM', icon: '🌅', unlocked: true },
    { title: 'Focus Master', description: '5+ hours of continuous study', icon: '🎯', unlocked: true },
    { title: 'Streak Warrior', description: '30-day completion streak', icon: '🔥', unlocked: false },
    { title: 'Goal Crusher', description: 'Complete 20 major goals', icon: '💪', unlocked: false }
  ];

  const weeklyData = [
    { day: 'Mon', completed: 85 },
    { day: 'Tue', completed: 92 },
    { day: 'Wed', completed: 78 },
    { day: 'Thu', completed: 96 },
    { day: 'Fri', completed: 88 },
    { day: 'Sat', completed: 75 },
    { day: 'Sun', completed: 82 }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header with Profile */}
      <div className="pt-8">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">👨‍🎓</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
        </div>
        
        <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg" style={{backgroundColor: '#7957ce'}}>
                AM
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-xs">🔥</span>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">{user?.displayName || 'User'}</h2>
              <p className="font-medium" style={{color: '#7957ce'}}>{user?.email}</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge className="text-gray-800 border-0 font-bold" style={{backgroundColor: '#fbbf24'}}>
                  <Star className="w-3 h-3 mr-1" />
                  Pro User
                </Badge>
                <Badge className="border font-bold" style={{backgroundColor: '#ede8f5', color: '#7957ce', borderColor: '#7957ce'}}>
                  Level 8 🎯
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Streak Achievement Card */}
      <Card className="p-6 border-0 shadow-xl rounded-3xl border-2" style={{backgroundColor: '#7957ce', borderColor: '#5a3f9a'}}>
        <div className="text-center text-white">
          <div className="text-5xl mb-3">🔥</div>
          <h3 className="text-2xl font-bold mb-2">7-Day Streak!</h3>
          <p className="text-purple-100 mb-4">You're on fire! Keep the momentum going!</p>
          <div className="flex justify-center space-x-1 mb-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-lg">🔥</span>
              </div>
            ))}
          </div>
          <p className="text-purple-200 text-sm">Only 3 more days to reach a 10-day milestone! 🏆</p>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-5 border-0 shadow-xl rounded-3xl border-2 hover:scale-105 transition-all duration-300" style={{backgroundColor: stat.bg, borderColor: '#ede8f5'}}>
            <div className="text-center">
              <div className="text-4xl mb-3">{stat.emoji}</div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Weekly Progress */}
      <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-3xl">📈</span>
          <h3 className="font-bold text-gray-800 text-lg">Weekly Performance</h3>
        </div>
        <div className="space-y-4">
          {weeklyData.map((day, index) => (
            <div key={index} className="flex items-center space-x-3">
              <span className="text-sm font-bold text-gray-700 w-10">{day.day}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-700 shadow-sm"
                  style={{ width: `${day.completed}%`, backgroundColor: '#7957ce' }}
                />
              </div>
              <div className="px-2 py-1 rounded-full" style={{backgroundColor: '#ede8f5'}}>
                <span className="text-xs font-bold" style={{color: '#7957ce'}}>{day.completed}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Achievements */}
      <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-3xl">🏅</span>
          <h3 className="font-bold text-gray-800 text-lg">Achievements</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div key={index} className={`p-4 rounded-3xl border-2 transition-all duration-300 hover:scale-105 ${
              achievement.unlocked 
                ? 'shadow-lg' 
                : 'bg-gray-50 border-gray-200 opacity-60'
            }`} style={{
              backgroundColor: achievement.unlocked ? '#fef3cd' : undefined,
              borderColor: achievement.unlocked ? '#fbbf24' : undefined
            }}>
              <div className="text-center">
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h4 className="font-bold text-gray-800 text-sm mb-2">{achievement.title}</h4>
                <p className="text-xs text-gray-600 mb-3">{achievement.description}</p>
                {achievement.unlocked ? (
                  <Badge className="text-gray-800 border-0 text-xs font-bold" style={{backgroundColor: '#fbbf24'}}>
                    ✨ Unlocked
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-gray-300 text-gray-500 text-xs">
                    🔒 Locked
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="p-6 border-0 shadow-xl rounded-3xl" style={{backgroundColor: '#7957ce'}}>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">AI Insights</h3>
            <p className="text-purple-100">Personalized productivity tips</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
            <p className="text-white font-medium">
              🎯 You're most productive between 9-11 AM. Schedule your hardest tasks then!
            </p>
          </div>
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
            <p className="text-white font-medium">
              🔥 Your 7-day streak is fantastic! Keep it up to unlock the Consistency Master badge.
            </p>
          </div>
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
            <p className="text-white font-medium">
              💪 Daily check-ins boost motivation by 40%! You're building powerful habits.
            </p>
          </div>
        </div>
      </Card>

      {/* Settings */}
      <Card className="p-4 bg-white/90 backdrop-blur-sm border-0 shadow-xl rounded-2xl">
        <div className="space-y-3">
          <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-purple-50">
            <Settings className="w-5 h-5 mr-3" />
            Settings & Preferences
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-purple-50">
            <Calendar className="w-5 h-5 mr-3" />
            Sync Calendar
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-700 hover:bg-purple-50">
            <Trophy className="w-5 h-5 mr-3" />
            Achievements Gallery
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-600 hover:bg-red-50"
            onClick={handleSignOut}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </Card>
    </div>
  );
}