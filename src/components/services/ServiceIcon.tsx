import {
  Code2,
  Megaphone,
  Palette,
  Smartphone,
  Video,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Palette,
  Video,
  Megaphone,
};

interface ServiceIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function ServiceIcon({
  name,
  size = 28,
  className,
}: ServiceIconProps) {
  const Icon = icons[name] ?? Code2; // fallback if the name is not mapped
  return <Icon size={size} className={className} aria-hidden="true" />;
}
