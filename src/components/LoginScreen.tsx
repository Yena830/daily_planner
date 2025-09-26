import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onSignUp: (email: string, password: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function LoginScreen({ onLogin, onSignUp, isLoading, error }: LoginScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (password !== confirmPassword) {
        return; // 密码不匹配，不提交
      }
      await onSignUp(email, password);
    } else {
      await onLogin(email, password);
    }
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f8f7fc'}}>
      <div className="max-w-sm mx-auto relative">
        {/* Header */}
        <div className="pt-8 text-center">
          <div className="mb-4">
            <div className="text-6xl mb-2">🗓️</div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="mt-1 font-medium" style={{color: '#7957ce'}}>
              {isSignUp 
                ? 'Start your AI-powered journey' 
                : 'Sign in to your AI Daily Planner'
              }
            </p>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="p-4 space-y-4">
          <Card className="p-6 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium">Email</Label>
                <div className="relative">
                  <Mail 
                    size={20} 
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#9ca3af',
                      pointerEvents: 'none',
                      zIndex: 10
                    }}
                  />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-2xl border-2 focus:border-purple-500"
                    style={{ paddingLeft: '48px', paddingRight: '12px' }}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium">Password</Label>
                <div className="relative">
                  <Lock 
                    size={20} 
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#9ca3af',
                      pointerEvents: 'none',
                      zIndex: 10
                    }}
                  />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 rounded-2xl border-2 focus:border-purple-500"
                    style={{ paddingLeft: '48px', paddingRight: '48px' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#9ca3af',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      zIndex: 10
                    }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

            {/* 确认密码字段 - 只在注册时显示 */}
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">Confirm Password</Label>
                <div className="relative">
                  <Lock 
                    size={20} 
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#9ca3af',
                      pointerEvents: 'none',
                      zIndex: 10
                    }}
                  />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12 rounded-2xl border-2 focus:border-purple-500"
                    style={{ paddingLeft: '48px', paddingRight: '48px' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#9ca3af',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      zIndex: 10
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            )}

            {/* 密码不匹配错误提示 */}
            {isSignUp && password && confirmPassword && password !== confirmPassword && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm">
                Passwords do not match
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading || (isSignUp && password !== confirmPassword)}
              className="w-full h-12 font-bold rounded-2xl shadow-lg transition-all duration-300"
              style={{
                background: isLoading || (isSignUp && password !== confirmPassword) 
                  ? '#d1d5db' 
                  : '#7957ce',
                color: isLoading || (isSignUp && password !== confirmPassword) 
                  ? '#6b7280' 
                  : 'white',
                border: 'none',
                cursor: isLoading || (isSignUp && password !== confirmPassword) 
                  ? 'not-allowed' 
                  : 'pointer'
              }}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Loading...</span>
                </div>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="ml-2 text-purple-600 hover:text-purple-700 font-semibold"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </Card>

        {/* Social Login Card */}
        <Card className="p-4 bg-white border-0 shadow-xl rounded-3xl border-2" style={{borderColor: '#ede8f5'}}>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-4">Or continue with</p>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-12 rounded-2xl border-2 hover:bg-gray-50 flex items-center justify-center"
                disabled
              >
                <span className="text-2xl mr-2">📧</span>
                Google
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-2xl border-2 hover:bg-gray-50 flex items-center justify-center"
                disabled
              >
                <span className="text-2xl mr-2">🍎</span>
                Apple
              </Button>
            </div>
          </div>
        </Card>

        {/* Features Preview */}
        <Card className="p-6 border-0 shadow-xl rounded-3xl" style={{backgroundColor: '#7957ce'}}>
          <div className="text-center text-white">
            <div className="text-4xl mb-3">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI-Powered Planning</h3>
            <p className="text-purple-100 text-sm mb-4">
              Smart scheduling based on your deadlines and priorities
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">📅</span>
                <span>Smart Scheduling</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🎯</span>
                <span>Goal Tracking</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">📱</span>
                <span>Mobile First</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">☁️</span>
                <span>Cloud Sync</span>
              </div>
            </div>
          </div>
        </Card>
        </div>
      </div>
    </div>
  );
}

