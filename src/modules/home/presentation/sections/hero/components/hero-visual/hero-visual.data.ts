// DATOS DE DEMOSTRACIÓN: cifras inventadas para el mockup; no son métricas de DevZeroEc ni de clientes.
// Los textos van en messages/*.json → Hero.demo.
import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Smartphone,
} from "lucide-react";

export const DEMO_VIEWS = [
  {
    id: "overview",
    icon: LayoutDashboard,
    cards: [128, 86, 24],
    bars: [38, 52, 44, 66, 58, 78, 70, 92, 64, 84, 74, 61],
    rows: [72, 45, 90],
  },
  {
    id: "analytics",
    icon: BarChart3,
    cards: [342, 57, 18],
    bars: [22, 30, 41, 38, 55, 49, 63, 71, 68, 80, 88, 95],
    rows: [64, 81, 33],
  },
  {
    id: "projects",
    icon: FolderKanban,
    cards: [12, 5, 3],
    bars: [70, 48, 86, 55, 40, 62, 91, 58, 45, 73, 52, 66],
    rows: [80, 55, 20],
  },
  {
    id: "mobile",
    icon: Smartphone,
    cards: [214, 39, 7],
    bars: [45, 60, 52, 74, 90, 68, 57, 49, 63, 78, 83, 71],
    rows: [58, 92, 41],
  },
  {
    id: "settings",
    icon: Settings,
    cards: [8, 4, 2],
    bars: [30, 34, 36, 33, 40, 42, 39, 45, 94, 47, 50, 76],
    rows: [100, 60, 75],
  },
] as const;

export type DemoViewId = (typeof DEMO_VIEWS)[number]["id"];

/** Claves de las tarjetas y de las filas de cada vista. */
export const DEMO_SLOTS = ["a", "b", "c"] as const;

export const DEMO_NOTES = ["order", "deploy", "message"] as const;
export type DemoNoteKind = (typeof DEMO_NOTES)[number];
export interface DemoNote {
  id: number;
  kind: DemoNoteKind;
}
