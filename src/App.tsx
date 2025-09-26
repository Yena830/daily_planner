import React, { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { AddTaskScreen } from './components/AddTaskScreen';
import { WeeklyOverviewScreen } from './components/WeeklyOverviewScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { LoginScreen } from './components/LoginScreen';
import { Home, Plus, Calendar, Bell, User } from 'lucide-react';
import { useAuth } from './contexts/AuthContext';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [authError, setAuthError] = useState<string | null>(null);
  const { user, loading, signIn, signUp, signOut } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    try {
      setAuthError(null);
      await signIn(email, password);
    } catch (error: any) {
      setAuthError(error.message);
    }
  };

  const handleSignUp = async (email: string, password: string) => {
    try {
      setAuthError(null);
      await signUp(email, password);
    } catch (error: any) {
      setAuthError(error.message);
    }
  };

  // Show loading screen while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🗓️</div>
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!user) {
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        isLoading={loading}
        error={authError}
      />
    );
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onAddTask={() => setActiveTab('add')} />;
      case 'add':
        return <AddTaskScreen onBack={() => setActiveTab('home')} />;
      case 'weekly':
        return <WeeklyOverviewScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen onAddTask={() => setActiveTab('add')} />;
    }
  };

  return (
    <div className="bg-violet-50 min-h-screen max-w-sm mx-auto relative" style={{backgroundColor: '#f8f7fc'}}>
      {/* Main Content */}
      <div className="pb-20">
        {renderScreen()}
      </div>

      {/* Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white shadow-2xl rounded-t-3xl" style={{borderTop: '1px solid #ede8f5'}}>
        <div className="flex justify-around py-3">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all duration-300 ${
              activeTab === 'home' ? 'scale-110' : 'text-gray-500'
            }`}
            style={{
              color: activeTab === 'home' ? '#7957ce' : '#6b7280',
              backgroundColor: activeTab === 'home' ? '#ede8f5' : 'transparent'
            }}
          >
            <Home size={20} />
            <span className="text-xs mt-1 font-medium">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('weekly')}
            className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all duration-300 ${
              activeTab === 'weekly' ? 'scale-110' : 'text-gray-500'
            }`}
            style={{
              color: activeTab === 'weekly' ? '#7957ce' : '#6b7280',
              backgroundColor: activeTab === 'weekly' ? '#ede8f5' : 'transparent'
            }}
          >
            <Calendar size={20} />
            <span className="text-xs mt-1 font-medium">Weekly</span>
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className="flex flex-col items-center py-3 px-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-xl"
            style={{backgroundColor: '#fbbf24'}}
          >
            <Plus size={24} className="text-white" />
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all duration-300 ${
              activeTab === 'notifications' ? 'scale-110' : 'text-gray-500'
            }`}
            style={{
              color: activeTab === 'notifications' ? '#7957ce' : '#6b7280',
              backgroundColor: activeTab === 'notifications' ? '#ede8f5' : 'transparent'
            }}
          >
            <Bell size={20} />
            <span className="text-xs mt-1 font-medium">Updates</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all duration-300 ${
              activeTab === 'profile' ? 'scale-110' : 'text-gray-500'
            }`}
            style={{
              color: activeTab === 'profile' ? '#7957ce' : '#6b7280',
              backgroundColor: activeTab === 'profile' ? '#ede8f5' : 'transparent'
            }}
          >
            <User size={20} />
            <span className="text-xs mt-1 font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}