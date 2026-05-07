import React, { ComponentType } from "react";
import * as LucideIcons from "lucide-react";
import { LucideProps } from "lucide-react";

interface LucideIconProps extends LucideProps {
  name: string;
}

const LucideIcon = ({ name, ...props }: LucideIconProps) => {
  // Cast through unknown to resolve type overlap issue
  const Icon = (LucideIcons as unknown as Record<string, ComponentType<LucideProps>>)[name];

  if (!Icon) {
    // Fallback to a default icon if name is invalid
    return <LucideIcons.CircleHelp {...props} />;
  }

  return <Icon {...props} />;
};

export default LucideIcon;
