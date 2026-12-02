"use client";

import type { SVGProps } from "react";
import {
  siDotnet,
  siGithub,
  siHtml5,
  siJavascript,
  siJquery,
  siPython,
  siSap,
  siCss,
  siPandas,
} from "simple-icons";
import {
  Sigma,
  FileSpreadsheet,
  Boxes,
  Gauge,
  Layers,
  Database,
  RefreshCw,
  ShieldCheck,
  Route,
  Server,
  Workflow,
  LayoutDashboard,
  Filter,
  ChartColumn,
  Table2,
  Braces,
  Monitor,
  Network,
} from "lucide-react";

type PathSpec = { d: string; opacity?: number };

const simpleIconPaths: Record<string, string> = {
  dotnet: siDotnet.path,
  github: siGithub.path,
  html5: siHtml5.path,
  css3: siCss.path,
  javascript: siJavascript.path,
  jquery: siJquery.path,
  python: siPython.path,
  sap: siSap.path,
  pandas: siPandas.path,
};

/** Hand-authored brand marks for technologies with no Simple Icons entry. */
const customIconPaths: Record<string, PathSpec[]> = {
  csharp: [
    {
      d: "M12 0c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm0 2.2c5.35 0 9.8 4.35 9.8 9.8s-4.45 9.8-9.8 9.8S2.2 17.35 2.2 12 6.65 2.2 12 2.2z",
    },
    {
      d: "M17.4 13.1c.25-.75.4-1.55.4-2.4 0-.85-.15-1.65-.4-2.4h-1.85v3.05h1.1v.55h-3.3v-.55h1.1V8.3h-1.9c-.6-.9-1.5-1.6-2.55-2 .4.6.65 1.3.65 2.05 0 .9-.35 1.75-.95 2.4.6.6 1 1.4 1.2 2.3h2c-.15-.6-.4-1.15-.75-1.6.35.15.7.25 1.1.3.4.05.75.05 1.1 0 .05.45.15.9.3 1.3h1.95z",
    },
    {
      d: "M8.3 11.4c-.6 0-1.05.25-1.05.75 0 .35.25.55.65.7.25.1.45.15.65.2-.25.05-.5.1-.8.15-.65.15-1.1.6-1.1 1.35 0 .85.7 1.35 1.75 1.35.65 0 1.2-.3 1.55-.85.15.4.2.85.2 1.35h1.6v-.05c-.2-.3-.25-.65-.2-1.05.35-.45.55-1.05.55-1.7 0-.4-.1-.75-.25-1.05.2-.25.35-.55.45-.9h-1.6c-.05.2-.15.4-.25.55-.4-.35-.9-.55-1.45-.55zm.15 3.05c.45 0 .8.3.8.85 0 .5-.35 1-.95 1-.45 0-.75-.3-.75-.7 0-.45.4-.75.9-.9.3-.1.6-.25.9-.25h.1z",
    },
  ],
  sqlserver: [
    { d: "M12 2.1c-4.3 0-7.9 1.2-7.9 2.7v14.4c0 1.5 3.6 2.7 7.9 2.7s7.9-1.2 7.9-2.7V4.8c0-1.5-3.6-2.7-7.9-2.7zm0 1.5c3.7 0 6.4 1 6.4 1.2S15.7 6 12 6 5.6 5 5.6 4.8 8.3 3.6 12 3.6z" },
    { d: "M6.6 8.4c1.5.5 3.4.8 5.4.8s3.9-.3 5.4-.8v3.2c-1.5.5-3.4.8-5.4.8s-3.9-.3-5.4-.8V8.4zm0 5.6c1.5.5 3.4.8 5.4.8s3.9-.3 5.4-.8v3.2c-1.5.5-3.4.8-5.4.8s-3.9-.3-5.4-.8V14z" },
  ],
  powerbi: [
    { d: "M15.5 2.6 8.3 4.2a.9.9 0 00-.7.9v15.1c0 .6.6 1 1.1.8l2.4-1.4V20l7.4-1.6c.4-.1.7-.5.7-.9V4.3c0-.6-.5-1.1-1.1-.9l-2.6.6V2.6zM9.8 18.4l-1 .6V5.9l6-.9v.9l-5 1.2v11.3z" },
  ],
  fabric: [
    { d: "M12 2 3 6.4v11.2L12 22l9-4.4V6.4L12 2zm0 2.3 6.8 3.6L12 11.5 5.2 7.9 12 4.3zM5 9.5l6 3.2v7L5 16.5v-7zm8 10.2v-7l6-3.2v7l-6 3.2z" },
    { d: "M12 12.8 7.6 10.4 12 8l4.4 2.4L12 12.8z", opacity: 0.5 },
  ],
  dax: [
    { d: "M3 11.2h5.2l2.6-6.4 4.4 14.4 2.6-8h3.2v1.6h-2.1l-3.6 11-4.4-14.2-1.4 3.8H3z" },
  ],
  powerquery: [
    { d: "M12 2.6c-5.2 0-9.4 4.2-9.4 9.4 0 3.4 1.8 6.4 4.5 8.1l-.9 1.9 3.1-1.2c.9.2 1.8.3 2.7.3 5.2 0 9.4-4.2 9.4-9.4S17.2 2.6 12 2.6zm0 1.6c4 0 7.8 2.6 7.8 7.8S16 19.2 12 19.2c-.8 0-1.6-.1-2.3-.3l-.5-.1-1.9.7.6-1.5-.4-.3A7.7 7.7 0 014.2 12c0-5.2 3.8-7.8 7.8-7.8z" },
    { d: "M11.1 7.4h1.9v9.2h-1.9z", opacity: 0.6 },
  ],
};

/**
 * Lucide-based marks for platform concepts that have no dedicated brand glyph
 * (Fabric services, gateways, DAX, semantic modelling, ranking logic).
 */
const lucideIcons: Record<string, typeof Sigma> = {
  dax: Sigma,
  model: Boxes,
  kpi: Gauge,
  dashboard: LayoutDashboard,
  powerquery: FileSpreadsheet,
  fabric: Network,
  gateway: Server,
  refresh: RefreshCw,
  security: ShieldCheck,
  workflow: Workflow,
  filter: Filter,
  chart: ChartColumn,
  table: Table2,
  braces: Braces,
  procedure: Database,
  ranking: ChartColumn,
  monitor: Monitor,
  layers: Layers,
  database: Database,
  route: Route,
};

export type TechIconName = string;

export function TechIcon({
  name,
  color,
  className = "",
  ...rest
}: { name: TechIconName; color?: string } & Omit<SVGProps<SVGSVGElement>, "name">) {
  const custom = customIconPaths[name];
  const simple = simpleIconPaths[name];
  const Lucide = lucideIcons[name];

  if (Lucide && !custom && !simple) {
    return (
      <Lucide
        className={className}
        strokeWidth={1.7}
        color={color ?? "currentColor"}
        aria-hidden="true"
        focusable="false"
        {...(rest as SVGProps<SVGSVGElement>)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      style={color ? { color } : undefined}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {custom ? (
        custom.map((p, i) => <path key={i} d={p.d} opacity={p.opacity ?? 1} />)
      ) : (
        <path
          d={simple ?? "M12 2a10 10 0 100 20 10 10 0 000-20z"}
          opacity={simple ? 1 : 0.2}
        />
      )}
    </svg>
  );
}
