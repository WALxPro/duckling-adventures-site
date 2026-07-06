import { CompassSpinner } from "./CompassSpinner";

export function TrailDivider() {
  return (
    <div className="trail-divider" aria-hidden>
      <span className="trail-dots" />
      <CompassSpinner />
      <span className="trail-dots" />
    </div>
  );
}