'use client';
import { siteConfig }from "@/app/data/siteConfig";

export default function UpperNav() {
    const message = siteConfig.announcements;
    const announcementItems = [...message, ...message]; // Duplicate the announcements for continuous scrolling
  
    return (
        <div className="bg-accent text-primary p-2 flex items-center justify-center overflow-hidden">
           <div className="animate-marquee flex whitespace-nowrap">
            {/*Original Items */}
               <div className="flex shrink-0 justify-around gap-15">
                    {announcementItems.map((item, index) => (
                        <div key={`orig-${index}`} className="flex-shrink-0">
                            <h3 key={index} className="text-white tracking-widest uppercase">
                                {item}
                            </h3>
                        </div>
                    ))}
               </div>

               
           </div>
           
        </div>
    );

}