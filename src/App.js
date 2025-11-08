import React from 'react';
import PageLayout from './layouts/PageLayout'
import { useTheme } from './theme/ThemeContext';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    
    <div className={`app ${theme}`}>
      <header>
        <button onClick={toggleTheme}>
          Сменить тему: {theme === 'light' ? 'День' : 'Ночь'}
        </button>
      </header>
      <PageLayout />
    </div>
  );
}