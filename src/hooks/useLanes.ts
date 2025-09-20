import { useEffect, useState } from "react";
import { TimelineDataManager } from "../manager/TimelineDataManager";

export function useLanes() {
  const [lanes, setLanes] = useState(() => [...TimelineDataManager.lanes]);

  useEffect(() => {
    return TimelineDataManager.on("timeline-data-updated", () =>
      setLanes([...TimelineDataManager.lanes])
    );
  }, []);

  return lanes;
}
