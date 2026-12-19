import React, { useState } from 'react';
import { ThemeType } from './types';
import ThemedButton from './components/ThemedButton';

const APP_STYLES: Record<ThemeType, React.CSSProperties> = {
  light: { backgroundColor: '#ffffff', color: '#333333', minHeight: '100vh' },
  dark: { backgroundColor: '#181a1f', color: '#eeeeee', minHeight: '100vh' },
};

export default function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={APP_STYLES[theme]}>
      <div style={{ padding: 24 }}>
        <h1>Демо withTheme</h1>
        <p>Текущая тема: {theme}</p>

        <ThemedButton theme={theme} onClick={toggleTheme}>
          Сменить тему
        </ThemedButton>
      </div>
    </div>
  );
}
