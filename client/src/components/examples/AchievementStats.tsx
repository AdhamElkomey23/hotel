import AchievementStats from '../AchievementStats';

export default function AchievementStatsExample() {
  const stats = [
    { value: "50+", label: "Industry Awards" },
    { value: "98%", label: "Guest Satisfaction" },
    { value: "5-Star", label: "Forbes Rating" },
    { value: "24/7", label: "Concierge Service" },
  ];

  return <AchievementStats stats={stats} />;
}
