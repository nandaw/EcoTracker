import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { DatabaseProvider } from './src/context/DatabaseContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <DatabaseProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </DatabaseProvider>
  );
}
