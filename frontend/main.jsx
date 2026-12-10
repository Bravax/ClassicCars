import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./src/pages/Home";
import Events from "./src/pages/Events";
import LegendaryCars from "./src/pages/LegendaryCars";
import Restorations from "./src/pages/Restorations";
import About from "./src/pages/About";
import Contact from "./src/pages/Contact";
import LegalNotices from "./src/pages/LegalNotices";
import ViewStats from "./src/pages/ViewStats";

const pageLabels = {
  "/": "Accueil",
  "/Events": "Événements",
  "/LegendaryCars": "Voitures de légende",
  "/Restorations": "Rénovations",
  "/About": "À propos",
  "/Contact": "Contact",
  "/MentionsLegales": "Mentions légales",
};

let lastTrackedPath;

function trackPageView(path) {
  if (path === lastTrackedPath || !pageLabels[path]) {
    return;
  }

  lastTrackedPath = path;
  fetch("/api/views", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path }),
    keepalive: true,
  }).catch(() => {
    // The site remains usable if the optional counter service is unavailable.
  });
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
  },
  {
    path: "/Events",
    element: <Events/>
  },
  {
    path: "/LegendaryCars",
    element: <LegendaryCars/>
  },
  {
    path: "/Restorations",
    element: <Restorations/>
  },
  {
    path: "/About",
    element: <About/>
  },
  {
    path: "/Contact",
    element: <Contact/>
  },
  {
    path: "/MentionsLegales",
    element: <LegalNotices/>
  },
  {
    path: "/Stats",
    element: <ViewStats/>
  }
]);

trackPageView(router.state.location.pathname);
router.subscribe((state) => trackPageView(state.location.pathname));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
