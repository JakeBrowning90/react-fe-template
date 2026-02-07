import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router";
// import ComponentName from "./components/ComponentName";
import DefaultView from "./components/DefaultView";
import ErrorScreen from "./components/ErrorScreen";

function App() {
  // State declarations
  const [count, setCount] = useState(0);

  // Functions

  // Render
  return (
    <>
      <header>Header</header>
      {/* Dynamic views as routes in main element */}
      <main>
        Main
        <Routes>
          {/* <Route path="/example" element={<ExampleView />} /> */}
          <Route path="/" element={<DefaultView />} />
          {/* Error view to catch invalid routes*/}
          <Route path="*" element={<ErrorScreen />} />
        </Routes>
      </main>
      <footer>Footer</footer>
    </>
  );
}

export default App;
