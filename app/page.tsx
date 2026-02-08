"use client";
import RidePanel from "./components/RidePanel";
import MapView from "./components/MapView";

export default function HomePage() {
  return (
    <main className=" w-full overflow-hidden">
      <div className="flex h-full flex-col lg:flex-row">
        {/* LEFT PANEL */}
        <aside className="
          w-full 
          lg:max-w-[420px] 
          lg:w-[420px] 
          border-r 
          bg-white 
          z-20
        ">
          <RidePanel />
        </aside>

        {/* MAP */}
        <section className="flex-1 relative">
          <MapView />
        </section>
      </div>
    </main>
  );
}
