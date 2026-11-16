"use client";

import { Play } from "lucide-react";

export function ReplayIntro() {
  return <button className="replay-intro" onClick={() => window.dispatchEvent(new Event("wda:open-intro"))}><Play size={15} /> Rever apresentação</button>;
}
