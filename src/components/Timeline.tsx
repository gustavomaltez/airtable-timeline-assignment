import { useMemo, useState, useRef, useEffect } from "react";
import { assignLanes, getDateRangeFromLanes } from "../helpers/lanes";
import { LaneRow } from "./LaneRow";
import {
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
} from "@heroicons/react/24/outline";
import { database } from "../database/localstorage";
import { useLanes } from "../hooks/useLanes";

// -----------------------------------------------------------------------------

const BASE_COLUMN_WIDTH_IN_PX = 120;
const MIN_ZOOM_LEVEL = 0.3;
const MAX_ZOOM_LEVEL = 3;
const ZOOM_INCREMENT = 0.2;

// -----------------------------------------------------------------------------

export function Timeline() {
  const lanes = useLanes();

  const [zoomLevel, setZoomLevel] = useState(() => {
    const savedZoom = database.getZoomLevel();
    return savedZoom !== null ? savedZoom : 1;
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const { assignedLanes, days } = useMemo(
    () => ({
      assignedLanes: assignLanes(lanes).map((items, index) => ({
        id: `row-${index}`,
        items,
      })),
      days: getDateRangeFromLanes(lanes),
    }),
    [lanes]
  );

  function handleZoomIn() {
    setZoomLevel((zoom) => {
      const newZoom = Math.min(zoom + ZOOM_INCREMENT, MAX_ZOOM_LEVEL);
      database.saveZoomLevel(newZoom);
      return newZoom;
    });
  }

  function handleZoomOut() {
    setZoomLevel((zoom) => {
      const newZoom = Math.max(zoom - ZOOM_INCREMENT, MIN_ZOOM_LEVEL);
      database.saveZoomLevel(newZoom);
      return newZoom;
    });
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "=") {
        e.preventDefault();
        handleZoomIn();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "-") {
        e.preventDefault();
        handleZoomOut();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "0") {
        e.preventDefault();
        setZoomLevel(1);
        database.saveZoomLevel(1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const columnWidth = BASE_COLUMN_WIDTH_IN_PX * zoomLevel;

  return (
    <div className="px-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Button
            onClick={handleZoomOut}
            disabled={zoomLevel <= MIN_ZOOM_LEVEL}
            variant="zoom-out"
          >
            Zoom Out
          </Button>
          <span className="text-sm text-gray-600 min-w-16 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <Button
            onClick={handleZoomIn}
            disabled={zoomLevel >= MAX_ZOOM_LEVEL}
            variant="zoom-in"
          >
            Zoom In
          </Button>
        </div>
        <div className="text-xs text-gray-500">
          Tip: Use Ctrl+/- to zoom timeline and Ctrl+0 to reset
        </div>
      </div>

      <div
        ref={containerRef}
        className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm"
      >
        <table className="border-collapse min-w-max">
          <thead>
            <tr>
              {days.map((day) => (
                <th
                  key={day}
                  className="border border-gray-300 p-2 bg-gray-100 text-xs text-center whitespace-nowrap"
                  style={{
                    width: `${columnWidth}px`,
                    minWidth: `${columnWidth}px`,
                  }}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {assignedLanes.map((lane) => (
              <LaneRow
                key={lane.id}
                lanes={lane.items}
                days={days}
                columnWidth={columnWidth}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "zoom-in" | "zoom-out";
  children: React.ReactNode;
}

function Button({
  variant,
  children,
  className = "",
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      {...buttonProps}
      className={`
        px-3 py-1 rounded text-sm transition-colors duration-200 flex items-center gap-1
        ${variant === "zoom-in" ? "bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed" : ""}
        ${variant === "zoom-out" ? "bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {variant === "zoom-in" && <MagnifyingGlassPlusIcon className="w-4 h-4" />}
      {variant === "zoom-out" && (
        <MagnifyingGlassMinusIcon className="w-4 h-4" />
      )}
      {children}
    </button>
  );
}
