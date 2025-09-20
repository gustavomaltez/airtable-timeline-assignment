import { dummyLanes, type Lane, LaneSchema } from "../data/lanes";

export const database = {
  saveZoomLevel(zoomLevel: number) {
    localStorage.setItem("zoomLevel", zoomLevel.toString());
  },
  getZoomLevel(): number | null {
    const zoomLevel = localStorage.getItem("zoomLevel");
    return zoomLevel ? parseFloat(zoomLevel) : null;
  },
  getLanes(): Lane[] {
    const data = localStorage.getItem("lanes");

    if (data) {
      try {
        const items = JSON.parse(data);
        const lanes: Lane[] = [];

        if (Array.isArray(items)) {
          for (const item of items) {
            const parsed = LaneSchema.safeParse(item);
            if (parsed.success) {
              lanes.push(parsed.data);
            } else {
              console.warn(
                `The following lane item saved in localStorage is invalid and will be ignored:`,
                item
              );
              console.error(parsed.error);
            }
          }
        }

        if (lanes.length > 0) {
          return lanes;
        }

        console.warn(
          "No valid lanes found in localStorage, loading the dummyLanes instead."
        );
        return dummyLanes;
      } catch (error) {
        console.error(
          "Failed to parse lanes from localStorage, loading the dummyLanes instead.",
          error
        );
        return dummyLanes;
      }
    }

    return dummyLanes;
  },
  saveLanes(lanes: Lane[]) {
    const data: Lane[] = [];
    for (const lane of lanes) {
      const parsed = LaneSchema.safeParse(lane);
      if (parsed.success) {
        data.push(parsed.data);
      } else {
        console.warn(
          `The following lane item will not be saved to localStorage because it's invalid:`,
          lane
        );
        console.error(parsed.error);
      }
    }
    localStorage.setItem("lanes", JSON.stringify(data));
  },
};
