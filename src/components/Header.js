import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useTheme } from '../theme/ThemeContext';

export default function Header({ title = "Лабораторные работы" }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className={`app ${theme}`}>
      <AppBar position="fixed" color="primary" enableColorOnDark>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} align="center">
            {title}
          </Typography>
          <button onClick={toggleTheme}>
            Сменить тему: {theme === 'light' ? 'День' : 'Ночь'}
          </button>
        </Toolbar>
      </AppBar>
    </div>
  );
}