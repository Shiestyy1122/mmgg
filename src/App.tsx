import { BrowserRouter, Routes, Route } from "react-router-dom"
import MomentumSite from "./MomentumSite_(2)"
import AdminLeadsPage from "./pages/AdminLeadsPage"
import PlumberPage from "./pages/PlumberPage"
import ElectricianPage from "./pages/ElectricianPage"
import BuilderPage from "./pages/BuilderPage"
import PlumberLeadGenPage from "./pages/PlumberLeadGenPage"
import ElectricianLeadGenPage from "./pages/ElectricianLeadGenPage"
import BuilderLeadGenPage from "./pages/BuilderLeadGenPage"
import PlumberMelbournePage from "./pages/PlumberMelbournePage"
import ElectricianMelbournePage from "./pages/ElectricianMelbournePage"
import BuilderMelbournePage from "./pages/BuilderMelbournePage"
import PlumberBrisbanePage from "./pages/PlumberBrisbanePage"
import ElectricianBrisbanePage from "./pages/ElectricianBrisbanePage"
import PlumberPerthPage from "./pages/PlumberPerthPage"
import BuilderPerthPage from "./pages/BuilderPerthPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MomentumSite />} />
        <Route path="/plumber-website-design-sydney" element={<PlumberPage />} />
        <Route path="/electrician-website-design-sydney" element={<ElectricianPage />} />
        <Route path="/builder-website-design-sydney" element={<BuilderPage />} />
        <Route path="/plumber-lead-generation-sydney" element={<PlumberLeadGenPage />} />
        <Route path="/electrician-lead-generation-sydney" element={<ElectricianLeadGenPage />} />
        <Route path="/builder-lead-generation-sydney" element={<BuilderLeadGenPage />} />
        <Route path="/plumber-lead-generation-melbourne" element={<PlumberMelbournePage />} />
        <Route path="/electrician-lead-generation-melbourne" element={<ElectricianMelbournePage />} />
        <Route path="/builder-lead-generation-melbourne" element={<BuilderMelbournePage />} />
        <Route path="/plumber-lead-generation-brisbane" element={<PlumberBrisbanePage />} />
        <Route path="/electrician-lead-generation-brisbane" element={<ElectricianBrisbanePage />} />
        <Route path="/plumber-lead-generation-perth" element={<PlumberPerthPage />} />
        <Route path="/builder-lead-generation-perth" element={<BuilderPerthPage />} />
        <Route path="/admin" element={<AdminLeadsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
