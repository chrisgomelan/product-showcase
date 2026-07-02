'use client';
import { siteConfig }from "@/app/data/siteConfig";

export default function UpperNav() {
    const message = siteConfig.announcements;
  
    return (
        <div className="overflow-hidden bg-accent text-primary">
            <div className="animate-marquee flex w-max min-w-max items-center whitespace-nowrap py-2">
                <div className="flex shrink-0 items-center gap-12 pr-12">
                    {message.map((item, index) => (
                        <h3 key={`first-${index}`} className="shrink-0 text-white tracking-widest uppercase">
                            {item}
                        </h3>
                    ))}
                </div>
                <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden="true">
                    {message.map((item, index) => (
                        <h3 key={`second-${index}`} className="shrink-0 text-white tracking-widest uppercase">
                            {item}
                        </h3>
                    ))}
                </div>
            </div>
        </div>
    );

}
