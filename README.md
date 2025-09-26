
# AI-Powered Daily Planner UI

This is a code bundle for AI-Powered Daily Planner UI. The original project is available at https://www.figma.com/design/a240ZiTh7r9VdVY24PZv6V/AI-Powered-Daily-Planner-UI.

## Features

- 🔐 **User Authentication**: Secure login/signup with Firebase Auth
- 🤖 **AI-Powered Planning**: Uses Gemini AI to generate daily schedules based on DDLs and priorities
- 📅 **Smart Scheduling**: Automatically plans tasks considering deadlines and available time
- 🎯 **Real-time Updates**: Dynamic rescheduling when new tasks are added
- 💾 **Cloud Storage**: Firebase Firestore for data persistence and sync
- 📱 **Mobile-First Design**: Optimized for mobile app experience
- 🌍 **English Interface**: All AI-generated content in English

## Setup

1. Install dependencies:
```bash
npm i
```

2. Set up APIs (optional but recommended):
   
   **Gemini AI:**
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   
   **Firebase (for user authentication and data storage):**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase config
   
   Create a `.env` file in the root directory:
   ```
   # Gemini AI
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   
   # Firebase
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

3. Start the development server:
```bash
npm run dev
```

## How it works

- The AI analyzes your tasks with DDLs and priorities
- Generates an optimal daily schedule in English
- Considers work hours (8 AM - 10 PM) and break times
- Falls back to local scheduling if API is unavailable
- Click "Re-plan" to regenerate the schedule

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.
  