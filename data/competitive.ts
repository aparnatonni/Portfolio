export type CompetitiveProfile = {
  platform: "Codeforces" | "LeetCode";
  handle: string;
  href: string;
  tier?: string;
  rating?: number;
};

export const competitive = {
  totalSolved: 500,
  blurb:
    "Consistent practice across algorithms and data structures — solving 500+ problems on Codeforces and LeetCode.",
  profiles: [
    {
      platform: "Codeforces",
      handle: "ApTon",
      tier: "Pupil",
      rating: 1329,
      href: "https://codeforces.com/profile/ApTon",
    },
    {
      platform: "LeetCode",
      handle: "aparna_tonni",
      href: "https://leetcode.com/u/aparna_tonni/",
    },
  ] as CompetitiveProfile[],
};
