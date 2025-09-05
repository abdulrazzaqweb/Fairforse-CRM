import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeContext"; // make sure you created this file
import Layout from "./components/Layout";

import WhatIsCrm from "./Pages/WhatIsCrm";
import WhatAreModules from "./Pages/WhatAreModules";
import WhatIsFairforce from "./Pages/WhatIsFairforce";
import AppsInFairforce from "./Pages/AppsInFairforce";
import FairforseForSales from "./components/FairforseForSales";
import EmailTemplates from "./components/EmailTempates";

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Wrap all pages inside Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<WhatIsCrm />} />
            <Route path="/fairforce" element={<WhatIsFairforce />} />
            <Route path="/appsfairforce" element={<AppsInFairforce />} />
            <Route path="/modules" element={<WhatAreModules />} />
            <Route path="/fairforse-sales" element={<FairforseForSales />} />
            <Route path="/email-templates" element={<EmailTemplates />} />


          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
