import { Stack } from "expo-router";
// Import your global CSS file
import "../global.css";
import React from 'react'
import { ThemeProvider } from '../context/theme.context'

export default function _layout() {
  return (
    <ThemeProvider>
      {/* Your app's routes go here */}
      <Stack>
        <Stack.Screen name="index" />
        <Stack.Screen name="(routes)/index" />
        <Stack.Screen name="movie" />
      </Stack>
    </ThemeProvider>
  );
}
