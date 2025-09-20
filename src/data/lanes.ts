import { z } from "zod";
import { getUniqueId } from "../helpers/ids";

export const LaneSchema = z.object({
  id: z.string().min(1, "ID is required"),
  start: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Start date must be in YYYY-MM-DD format"),
  end: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "End date must be in YYYY-MM-DD format"),
  name: z.string().min(1, "Name is required"),
  color: z
    .string()
    .regex(/^[0-9a-fA-F]{6}$/, "Color must be a 6-digit hexadecimal value"),
});

export type Lane = z.infer<typeof LaneSchema>;

const dummyLanesWithoutIds: Omit<Lane, "id">[] = [
  {
    start: "2021-01-14",
    end: "2021-01-22",
    name: "Recruit translators",
    color: "2d7ff9",
  },
  {
    start: "2021-01-17",
    end: "2021-01-31",
    name: "Create lesson plan 1",
    color: "20c933",
  },
  {
    start: "2021-02-05",
    end: "2021-02-13",
    name: "Translate phrases for lesson 1",
    color: "20c933",
  },
  {
    start: "2021-02-07",
    end: "2021-03-08",
    name: "Create dark mode design",
    color: "fcb400",
  },
  {
    start: "2021-02-14",
    end: "2021-02-22",
    name: "Recruit copyeditors",
    color: "2d7ff9",
  },
  {
    start: "2021-02-18",
    end: "2021-02-24",
    name: "Proofread translations for lesson 1",
    color: "20c933",
  },
  {
    start: "2021-02-20",
    end: "2021-02-22",
    name: "Finalize logo",
    color: "fcb400",
  },
  {
    start: "2021-02-21",
    end: "2021-03-22",
    name: "Implement dark mode",
    color: "f82b60",
  },
  {
    start: "2021-02-21",
    end: "2021-02-28",
    name: "Finalize lesson plan 1",
    color: "20c933",
  },
  {
    start: "2021-02-23",
    end: "2021-02-23",
    name: "Approve logo",
    color: "fcb400",
  },
  {
    start: "2021-03-03",
    end: "2021-03-29",
    name: "Create lesson plan 2",
    color: "20c933",
  },
  {
    start: "2021-03-30",
    end: "2021-04-08",
    name: "Translate phrases for lesson 2",
    color: "20c933",
  },
  {
    start: "2021-04-01",
    end: "2021-04-04",
    name: "Debug mobile notification error",
    color: "f82b60",
  },
  {
    start: "2021-04-05",
    end: "2021-04-06",
    name: "Test debugged mobile notifications",
    color: "f82b60",
  },
  {
    start: "2021-04-16",
    end: "2021-04-30",
    name: "Beta test",
    color: "f82b60",
  },
  {
    start: "2021-05-01",
    end: "2021-05-01",
    name: "Launch day",
    color: "fcb400",
  },
];

export const dummyLanes: Lane[] = dummyLanesWithoutIds.map((lane) => ({
  ...lane,
  id: getUniqueId(),
}));
