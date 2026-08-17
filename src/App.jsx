import { StrictMode, useState } from "react";

import "./App.css";
import { VirtualList } from "./features/virtualization";
import { Dashboard } from "./features/dashboard";
import { ComplexForm } from "./features/complex-form";
function App() {
  return (
    <StrictMode>
      <section>
        <VirtualList />
        <Dashboard />
        <ComplexForm />
      </section>
    </StrictMode>
  );
}

export default App;
