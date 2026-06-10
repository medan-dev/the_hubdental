import React from "react";

interface LogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "horizontal" | "vertical" | "icon-only";
  isDarkBg?: boolean;
}

export default function Logo({ className = "", size = "md", variant = "horizontal", isDarkBg = false }: LogoProps) {
  // Size settings
  const sizeMap = {
    xs: { icon: "w-8 h-8", text: "text-base", sub: "text-[9px]" },
    sm: { icon: "w-10 h-10", text: "text-lg", sub: "text-[10px]" },
    md: { icon: "w-16 h-16 md:w-20 md:h-20", text: "text-xl md:text-2xl", sub: "text-xs md:text-sm" },
    lg: { icon: "w-28 h-28", text: "text-3xl", sub: "text-sm" },
    xl: { icon: "w-36 h-36 md:w-48 md:h-48", text: "text-4xl md:text-5.5xl", sub: "text-sm md:text-base" },
  };

  const currentSizes = sizeMap[size];

  // Colors based on background
  const primaryTextColor = isDarkBg ? "text-white" : "text-[#0B8594]";
  const subTextColor = isDarkBg ? "text-[#22D3EE]" : "text-[#17B8C9]";
  const toothColor = isDarkBg ? "#17B8C9" : "#17B8C9";

  // Helper component for the brand text
  const logoText = (
    <div className={`flex flex-col text-left ${variant === "vertical" ? "items-center text-center mt-3" : "justify-center"}`}>
      <span className={`font-serif font-black tracking-wide select-none ${primaryTextColor} ${currentSizes.text}`} style={{ fontFamily: "Georgia, Playfair Display, serif" }}>
        DENTAL HUB
      </span>
      <span className={`font-sans font-semibold tracking-wider uppercase ${subTextColor} ${currentSizes.sub}`} style={{ letterSpacing: "0.12em" }}>
        come smile with us
      </span>
    </div>
  );

  return (
    <div className={`flex items-center gap-4 ${variant === "vertical" ? "flex-col" : "flex-row"} ${className}`}>
      {/* Handcrafted, accurate vector SVG representing the precise teal tooth smile brand logo */}
      <svg
        viewBox="0 0 500 500"
        className={`${currentSizes.icon} shrink-0 text-[#17B8C9]`}
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main upper tooth crown & left root section */}
        <path
          d="M 235,114 
             C 217,90 190,83 158,83 
             C 107,83 61,114 53,178 
             C 41,270 78,410 114,460 
             C 121,470 128,470 133,460 
             C 137,452 139,436 139,410 
             C 139,360 116,295 99,252 
             C 99,252 147,314 168,314 
             C 178,314 182,300 182,283 
             C 182,238 152,198 128,154 
             C 114,129 133,103 162,103 
             C 189,103 214,122 235,142 
             C 246,152 254,152 265,142 
             C 286,122 311,103 338,103 
             C 367,103 386,129 372,154
             C 348,198 318,238 318,283
             C 318,300 322,314 332,314
             C 353,314 401,252 401,252
             C 384,295 361,360 361,410
             C 361,436 363,452 367,460
             C 372,470 379,470 386,460
             C 422,410 459,270 447,178
             C 439,114 393,83 342,83
             C 310,83 283,90 265,114
             C 255,127 245,127 235,114 Z"
          fill="#17B8C9"
        />

        {/* Separated lower outer roots accent path */}
        <path
          d="M 125,435 
             C 120,442 110,432 115,420 
             C 125,395 130,360 128,320 
             C 126,290 115,260 100,240 
             C 107,250 115,265 119,285 
             C 124,310 126,340 123,375 
             C 121,398 123,418 125,435 Z"
          fill="#17B8C9"
          opacity="0.85"
        />
        <path
          d="M 375,435 
             C 379,418 381,398 379,375 
             C 376,340 378,310 383,285 
             C 387,265 395,250 402,240 
             C 387,260 376,290 374,320 
             C 372,360 377,395 387,420 
             C 392,432 382,442 377,435 Z"
          fill="#17B8C9"
          opacity="0.85"
        />

        {/* HAPPY SMILEY FACE */}
        {/* Left Sparkle Eye */}
        <path
          d="M 155,200 
             C 155,190 160,185 170,185 
             C 160,185 155,180 155,170 
             C 155,180 150,185 140,185 
             C 150,185 155,190 155,200 Z"
          fill="#17B8C9"
        />

        {/* Right Sparkle Eye */}
        <path
          d="M 345,200 
             C 345,190 350,185 360,185 
             C 350,185 345,180 345,170 
             C 345,180 340,185 330,185 
             C 340,185 345,190 345,200 Z"
          fill="#17B8C9"
        />

        {/* Smile Mouth Path */}
        <path
          d="M 160,230 
             Q 250,335 340,230"
          fill="none"
          stroke="#17B8C9"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Left Leaf cheeks / dimples */}
        <path
          d="M 160,230 
             C 145,225 150,210 162,215 
             C 170,220 168,235 160,230 Z"
          fill="#17B8C9"
        />

        {/* Right Leaf cheeks / dimples */}
        <path
          d="M 340,230 
             C 355,225 350,210 338,215 
             C 330,220 332,235 340,230 Z"
          fill="#17B8C9"
        />
      </svg>

      {/* Brand Text labels */}
      {variant !== "icon-only" && logoText}
    </div>
  );
}
