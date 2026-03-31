import { createBrowserRouter, Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { HomePage } from "./pages/HomePage";
import { WorkPage } from "./pages/WorkPage";
import { ShowcasePage } from "./pages/ShowcasePage";
import { AboutPage } from "./pages/AboutPage";
import { CaseStudyDetailPage } from "./pages/CaseStudyDetailPage";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function Root() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#8B1A33] selection:text-[#FDFBF7] bg-[#FDFBF7] text-[#2D2422]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "work", Component: WorkPage },
      { path: "work/:id", Component: CaseStudyDetailPage },
      { path: "showcase", Component: ShowcasePage },
      { path: "about", Component: AboutPage },
    ],
  },
]);
