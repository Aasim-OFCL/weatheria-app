import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import StatsGrid from "../components/StatsGrid/StatsGrid";
import Forecast from "../components/Forecast/Forecast";
import Landmark from "../components/Landmark/Landmark";
import MapSection from "../components/MapSection/MapSection";
import Footer from "../components/Footer/Footer";

import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />

      <main className="dashboard-content">
        <Hero />

        <StatsGrid />

        <Forecast />

        <Landmark />

        <MapSection />
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;