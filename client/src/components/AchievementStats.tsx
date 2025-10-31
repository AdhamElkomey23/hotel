interface Stat {
  value: string;
  label: string;
}

interface AchievementStatsProps {
  stats: Stat[];
}

export default function AchievementStats({ stats }: AchievementStatsProps) {
  return (
    <section className="py-20 md:py-24 px-6 bg-card border-y border-card-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center"
              data-testid={`stat-${index}`}
            >
              <p 
                className="font-serif font-light text-5xl md:text-6xl text-primary mb-3"
                data-testid={`text-stat-value-${index}`}
              >
                {stat.value}
              </p>
              <p 
                className="text-sm md:text-base uppercase tracking-widest text-muted-foreground font-medium"
                data-testid={`text-stat-label-${index}`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
