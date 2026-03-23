import { BookOpenText, ChartCandlestick, CloudUpload, Notebook, NotepadText, OctagonAlert, Scale, SearchCheck, ShieldAlert, Siren, Users } from "lucide-react";

const icons = {
  OctagonAlert,
  Siren,
  BookOpenText,
  SearchCheck,
  Users,
  Notebook,
  NotepadText,
  ShieldAlert,
  Scale,
  ChartCandlestick,
  CloudUpload,
} as const;

type IconName = keyof typeof icons;

interface IconProps {
  name: any;
  className?: string;
  size?: number;
}

const Icon = ({ name, className, size }: IconProps) => {
  const IconComponent = icons[name as keyof typeof icons];

  if (!IconComponent) {
    return null;
  }

  return <IconComponent className={className} size={size} />;
};

export default Icon;
