export function ContributionGraph({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex flex-wrap gap-1">
      {data.map((level, i) => (
        <div
          key={i}
          title={`Day ${i + 1}: ${level} contributions`}
          className="h-3 w-3 rounded-sm"
          style={{
            backgroundColor:
              level === 0
                ? "rgb(39 39 42)"
                : `rgba(16, 185, 129, ${0.25 + (level / max) * 0.75})`,
          }}
        />
      ))}
    </div>
  );
}
