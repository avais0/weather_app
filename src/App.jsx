import React, { useState } from "react";
import Weather from "./components/Weather";

const App = () => {
  const [theme, setTheme] = useState("theme-default");

  return (
    <div className={`app ${theme}`}>
      <Weather onThemeChange={setTheme} />
    </div>
  );
};

export default App;