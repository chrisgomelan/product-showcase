import { siteConfig } from "@/app/data/siteConfig";

export default function UpperNav() {
  const message = siteConfig.announcements;
  const loopedAnnouncements = Array.from({ length: 6 }, () => message).flat();

  return (
    <div className="overflow-hidden bg-accent p-2 text-primary">
      <div className="animate-marquee flex min-w-max w-max items-center whitespace-nowrap">
        <div className="flex shrink-0 items-center gap-12">
          {loopedAnnouncements.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="shrink-0 text-white tracking-widest uppercase"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
