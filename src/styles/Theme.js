import React from 'react';
import { ThemeProvider } from 'styled-components';

const lightTheme = {
  backgroundColor: "#f5f5fd",
  secondBackground: "#ffffff",
  borderColor: "#e7e3fa",
  lineColor: "#d5cff0",
  navBackground: "rgba(245, 241, 241, 0.3)",
  headerColor: "#181818",
  textColor: "#696969",
  mainColor: "#6a50d3",  
  secondColor: "#dbd2ff",
  gradientColor: "linear-gradient(45deg, #8871e6, #5a43b9)",
  boxShadow: "8px 8px 18px #d4d4d4, -8px -8px 18px #ffffff",
  keyword: "blue",
  className: "#78b3da",
};

const darkTheme = {
  backgroundColor: "#0a0d14",
  secondBackground: "#10141f",
  borderColor: "#1c2333",
  lineColor: "#2b3448",
  navBackground: "rgba(10, 13, 20, 0.6)",
  headerColor: '#e0e7fd',
  textColor: "#9aa7ba",
  mainColor: "#5CE8D2",
  secondColor: "#122B39",
  gradientColor: "linear-gradient(45deg, #5CE8D2, #48c2b0)",
  boxShadow: "none",
  keyword: "#6fa8f5",
  className: "#389d89"
};

function Theme({ children, theme }) {
  return <ThemeProvider theme={theme === 'dark' ? darkTheme : lightTheme}>{children}</ThemeProvider>;
}

export default Theme;