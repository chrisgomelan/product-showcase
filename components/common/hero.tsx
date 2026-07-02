import CraftBadge from "@/components/common/craft-badge";
import { siteConfig } from "@/app/data/siteConfig";
import {Button} from "@/components/ui/button";
export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-surface text-primary">
      <div className="absolute inset-0 flex gap-4 flex-col items-center justify-center space-y-4">

      {/* Background Layer Part*/}
      <div className="absolute inset-0 h-full w-full">
          {/*Top left*/}
        <div className="absolute top-[-5%] left-[5%] w-[10%] transform rotate-[-20deg] ">
            <img src={siteConfig.hero.heroTopleftImage} alt="Top Left Background" className="w-full h-full object-cover" />
          </div>

          {/*Top right*/}
          <div className="absolute top-[1%] right-[5%] w-[15%] transform rotate-[15deg]">
            <img src={siteConfig.hero.heroToprightImage} alt="Top Right Background" className="w-full h-full object-cover" />
          </div>

          {/*Bottom left*/}
          <div className="absolute bottom-[10%] left-[5%] w-[10%] transform rotate-[10deg]">
            <img src={siteConfig.hero.heroBottomleftImage} alt="Bottom Left Background" className="w-full h-full object-cover" />
          </div>

          {/*Bottom right*/}
          <div className="absolute bottom-[-1%] right-[5%] w-[10%] transform rotate-[-15deg]">
            <img src={siteConfig.hero.heroBottomrightImage} alt="Bottom Right Background" className="w-full h-full object-cover" />
          </div>

          {/*Middle Left*/}
          <div className="absolute left-[18%] top-[40%] w-[10%] transform -translate-x-1/2 -translate-y-1/2 rotate-[5deg]">
            <img src={siteConfig.hero.heroMiddleleftImage} alt="Middle Left Background" className="w-full h-full object-cover" />
          </div>

          {/*Middle Right*/}
          <div className="absolute right-[15%] top-[65%] w-[10%] transform -translate-x-1/2 -translate-y-1/2 rotate-[-5deg]">
            <img src={siteConfig.hero.heroMiddlerightImage} alt="Middle Right Background" className="w-full h-full object-cover" />
          </div>
      {/*End of Background Layer Part*/}
        
      </div>

    <div className="relative z-10 top-[-100px] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <CraftBadge variant="primary">{siteConfig.hero.badgeText}</CraftBadge>
        <h1 className="text-5xl font-bold text-center text-primary uppercase">
          {siteConfig.hero.firstPhrase}
          <br/>
          <span className="text-secondary">{siteConfig.hero.secondPhrase}</span>
        </h1>
        <p className="text-lg text-center text-primary">
          {siteConfig.hero.description}
        </p>
        <div className="flex gap-4">
          {siteConfig.hero.button1Text && siteConfig.hero.button1Link && (
            <Button size="lg" asChild>
              <a href={siteConfig.hero.button1Link}>
                {siteConfig.hero.button1Text}
              </a>
            </Button>
          )}
          {siteConfig.hero.button2Text && siteConfig.hero.button2Link && (
            <Button size="lg" variant="outline" asChild>
              <a href={siteConfig.hero.button2Link}>
                {siteConfig.hero.button2Text}
              </a>
            </Button>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}