import { useMemo, useState } from "react";
import { BookingStore } from "@/persistence/booking-store";
import { DefaultsStore } from "@/persistence/defaults-store";
import { FoodLibraryStore } from "@/persistence/food-library-store";
import { BuilderRoute } from "./routes/BuilderRoute";
import { DashboardRoute } from "./routes/DashboardRoute";
import { SettingsRoute } from "./routes/SettingsRoute";
import type { RouteName } from "./routes";

export function App() {
  const stores = useMemo(
    () => ({
      bookings: new BookingStore(),
      defaults: new DefaultsStore(),
      library: new FoodLibraryStore()
    }),
    []
  );
  const [route, setRoute] = useState<RouteName>("dashboard");
  const [editingId, setEditingId] = useState<string | undefined>();

  const openBuilder = (id?: string) => {
    setEditingId(id);
    setRoute("builder");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Menu PDF Builder</h1>
        <nav aria-label="Primary">
          <button className={route === "dashboard" ? "active" : ""} onClick={() => setRoute("dashboard")}>
            Dashboard
          </button>
          <button className={route === "builder" ? "active" : ""} onClick={() => openBuilder()}>
            New Booking
          </button>
          <button className={route === "settings" ? "active" : ""} onClick={() => setRoute("settings")}>
            Settings
          </button>
        </nav>
      </aside>
      <main className="main">
        {route === "dashboard" && <DashboardRoute stores={stores} onCreate={() => openBuilder()} onOpen={openBuilder} />}
        {route === "builder" && <BuilderRoute stores={stores} bookingId={editingId} onSaved={() => setRoute("dashboard")} />}
        {route === "settings" && <SettingsRoute stores={stores} />}
      </main>
    </div>
  );
}
