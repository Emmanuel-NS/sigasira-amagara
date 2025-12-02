import { useTheme } from "@/theme/ThemeContext";
import { CSSProperties } from "react";
import { appConfig } from "@/config/appConfig";

interface BrandMarkProps {
  variant?: "auto" | "light" | "dark";
  size?: number;
  style?: CSSProperties;
}

const sources = {
  light: "/assets/logo.png",
  dark: "/assets/logo.png"
};

export function BrandMark({ variant = "auto", size = 160, style }: BrandMarkProps) {
  const { mode } = useTheme();
  const resolved = variant === "auto" ? mode : variant;

  return (
    <img
      src={sources[resolved]}
      alt={`${appConfig.business.name} logo`}
      width={size}
      height="auto"
      loading="lazy"
      style={{
        display: "block",
        objectFit: "contain",
        maxWidth: "100%",
        height: "auto",
        flexShrink: 0,
        ...style
      }}
    />
  );
}
