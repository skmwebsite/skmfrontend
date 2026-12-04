import { getReels } from "@/src/utils/instagram";
import { instagramUrl } from "@/src/utils/socialLinks";
import React from "react";
import ReelsCarousel from "./ReelsCarousel";

// Reel shortcodes from instagram.com/shreekakajimasale
const REEL_SHORTCODES = [
  "DTNps1DiYFG",
  "DDtBUtGomYL",
  "DYPonutsEog",
  "DYuiegGsq1c",
  "C-DAmOsBxFI",
  "DXo-7OkjPwj",
];

const ReelsSection = async () => {
  const reels = await getReels(REEL_SHORTCODES);

  return (
    <div className="~pt-[1.5625rem]/[5rem]">
      <ReelsCarousel reels={reels} instagramUrl={instagramUrl} />
    </div>
  );
};

export default ReelsSection;
