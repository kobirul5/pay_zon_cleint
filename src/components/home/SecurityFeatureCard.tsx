import type { LucideIcon } from "lucide-react";

export default function SecurityFeatureCard({ title, description, Icon }: { title: string; description: string; Icon: LucideIcon }) {
  return <article className="security-point"><span className="point-icon"><Icon /></span><h3>{title}</h3><p>{description}</p></article>;
}
