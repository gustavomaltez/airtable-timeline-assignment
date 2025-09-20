import type { Lane } from "../data/lanes";

// -----------------------------------------------------------------------------

/**
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * @param items - Array of Lane items to be assigned to lanes
 * @returns an array of arrays containing items grouped by lanes.
 */
export function assignLanes(items: Lane[]): Lane[][] {
  const sortedItems: Lane[] = items.sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );

  const lanes: Lane[][] = [];

  for (const item of sortedItems) {
    _assignItemToLane({ lanes, item });
  }

  return lanes;
}

function _assignItemToLane({ lanes, item }: { lanes: Lane[][]; item: Lane }) {
  for (const lane of lanes) {
    if (
      new Date(lane[lane.length - 1].end).getTime() <
      new Date(item.start).getTime()
    ) {
      return lane.push(item);
    }
  }
  lanes.push([item]);
}

// -----------------------------------------------------------------------------

const DAY_IN_MS = 1000 * 60 * 60 * 24;

/**
 * Given a lane, calculates its duration in days.
 * - 1 is added to include both the start and end dates in the count.
 * - It assumes that the start and end dates are inclusive.
 * - If the start and end dates are the same, it returns 1.
 * @param lane The lane object containing start and end date strings
 * @returns The duration of the lane in days
 */
export function calculateLaneDurationInDays(lane: Lane): number {
  const start = new Date(lane.start);
  const end = new Date(lane.end);
  const difference = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(difference / DAY_IN_MS) + 1;
}

// -----------------------------------------------------------------------------

/**
 * Generates an array of date strings representing each day between the earliest start date
 * and the latest end date from the provided lanes.
 * @param lanes - Array of Lane objects with start and end date strings
 * @returns Array of date strings in YYYY-MM-DD format
 */
export function getDateRangeFromLanes(lanes: Lane[]): string[] {
  const allStartDates = lanes.map((lane) => new Date(lane.start).getTime());
  const allEndDates = lanes.map((lane) => new Date(lane.end).getTime());
  const start = new Date(Math.min(...allStartDates));
  const end = new Date(Math.max(...allEndDates));

  const dates: string[] = [];

  for (
    let currentDate = start;
    currentDate <= end;
    currentDate.setDate(currentDate.getDate() + 1)
  ) {
    dates.push(new Date(currentDate).toISOString().split("T")[0]);
  }

  return dates;
}
