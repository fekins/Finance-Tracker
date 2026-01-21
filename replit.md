# Finance Tracker App

## Overview

A React Native/Expo mobile application designed to help families stay connected through location sharing, check-ins, and status updates. Despite the name "Family Tracker," the current implementation focuses on budget/expense tracking functionality with plans to evolve into the family safety features described in the design guidelines.

The app follows a "soft & approachable" aesthetic with warm peach gradients and friendly UI elements. It's built as a cross-platform solution targeting iOS, Android, and web using Expo's managed workflow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React Native/Expo)
- **Framework**: Expo SDK 54 with React 19 and React Native 0.81
- **Navigation**: React Navigation v7 with native stack navigators and bottom tabs
- **State Management**: React Context (BudgetContext) for local state, TanStack React Query for server state
- **Styling**: StyleSheet API with a custom theme system supporting light/dark modes
- **Animations**: React Native Reanimated for gesture-based and layout animations
- **Storage**: AsyncStorage for local persistence of transactions

### Backend (Express)
- **Server**: Express 5 with TypeScript, running on the same host as the Expo dev server
- **Database Schema**: Drizzle ORM with PostgreSQL (schema defined but using in-memory storage currently)
- **API Pattern**: REST endpoints prefixed with `/api`, CORS configured for Replit domains

### Project Structure
- `client/` - React Native app code (screens, components, navigation, hooks)
- `server/` - Express backend (routes, storage, templates)
- `shared/` - Shared types and database schema (Drizzle + Zod)
- Path aliases: `@/` maps to `client/`, `@shared/` maps to `shared/`

### Design Patterns
- **Component Architecture**: Themed components (ThemedText, ThemedView) with consistent styling
- **Screen Layout**: Gradient backgrounds with safe area handling and blur effects
- **Charts**: Custom SVG-based chart components (DonutChart, AreaChart, LineChart, PieChart)
- **Error Handling**: React Error Boundary with development-friendly error display

### Key Technical Decisions
1. **Expo Managed Workflow**: Simplifies cross-platform development and deployment
2. **Native Stack Navigation**: Uses native navigation primitives for better performance
3. **Drizzle ORM**: Type-safe database queries with Zod schema validation
4. **In-Memory Storage**: Current implementation uses MemStorage, with PostgreSQL schema ready for production

## External Dependencies

### Third-Party Services
- **Database**: PostgreSQL via Drizzle ORM (requires DATABASE_URL environment variable)
- **Fonts**: Google Fonts (Nunito) via @expo-google-fonts

### Key Libraries
- **UI**: expo-linear-gradient, expo-blur, expo-glass-effect, react-native-svg
- **Navigation**: @react-navigation/native, @react-navigation/bottom-tabs, @react-navigation/native-stack
- **Data**: @tanstack/react-query, drizzle-orm, drizzle-zod
- **Gestures**: react-native-gesture-handler, react-native-reanimated
- **Utilities**: expo-haptics, expo-image, expo-web-browser

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `EXPO_PUBLIC_DOMAIN`: API server domain for client requests
- `REPLIT_DEV_DOMAIN`: Development domain for Expo bundler proxy