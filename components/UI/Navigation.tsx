"use client";

import { useStore } from "@/store/useStore";
import "./Navigation.css";

// Header for the 3D room. It shares the 2D page's look so switching views
// feels like the same site: cream bar with a thin rule underneath, the serif
// "David Tan" wordmark, plain links with a wine underline, and small
// monospace labels like the 2D page's "SYDNEY, AUSTRALIA" eyebrow.
// Colours come from the 2D page's variables (BarebonesView.css), so night
// mode carries over too.
export function Navigation() {
  const { activePanel, setActivePanel, setCameraPosition } = useStore();

  const navItems = [
    // same links as the 2D header; Home opens the intro ("about" panel)
    { id: "about", label: "Home" },
    { id: "journey", label: "Journey" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ] as const;

  const cameraControls = [
    { id: "home", label: "Home" },
    { id: "desk", label: "Desk" },
    { id: "overview", label: "Room" },
  ] as const;

  return (
    <header className="nav3d">
      <div className="nav3d-bar">
        <span className="nav3d-brand">David Tan</span>

        <nav aria-label="Main">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={activePanel === item.id ? "true" : undefined}
              onClick={() => setActivePanel(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav3d-camera" aria-label="Camera">
          <span className="nav3d-eyebrow">View</span>
          {cameraControls.map((control) => (
            <button key={control.id} type="button" onClick={() => setCameraPosition(control.id)}>
              {control.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
