import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import WebDev from "./pages/WebDev";
import AppDev from "./pages/AppDev";
import UIUX from "./pages/UIUX";

function App() {
  return (
    <BrowserRouter>

      <div className="layout">

        <Sidebar />

        <div className="main">

          <Header />

          <div className="content">

            <Routes>

              <Route path="/" element={<Home />} />

              <Route path="/about" element={<About />} />

              <Route path="/services" element={<Services />}>

                <Route path="web" element={<WebDev />} />

                <Route path="app" element={<AppDev />} />

                <Route path="uiux" element={<UIUX />} />

              </Route>

              <Route path="/contact" element={<Contact />} />

              <Route path="/profile" element={<Profile />} />

              <Route path="/settings" element={<Settings />} />

            </Routes>

          </div>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;
