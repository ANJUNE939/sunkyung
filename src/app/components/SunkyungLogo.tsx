import logoImage from "figma:asset/de8b6f8498a7f002686d7957f2e9d3b618f97e6c.png";

export function SunkyungLogo({ 
  className = "", 
  width = 200, 
  height,
  variant = "default"
}: { 
  className?: string; 
  width?: number; 
  height?: number;
  variant?: "default" | "light";
}) {
  // Logo aspect ratio from image (approximately 5:1)
  const aspectRatio = 5;
  const calculatedHeight = height || width / aspectRatio;

  return (
    <img
      src={logoImage}
      alt="선경세무법인"
      className={className}
      style={{ 
        width: `${width}px`, 
        height: `${calculatedHeight}px`,
        objectFit: 'contain',
        // Enhance logo visibility based on background
        filter: variant === "light" 
          ? "brightness(1.15) contrast(1.05)" 
          : "brightness(1) contrast(1)",
      }}
    />
  );
}
