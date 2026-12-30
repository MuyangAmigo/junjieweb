import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function SiteControls({ locale, dict }: { locale: string; dict: Dictionary }) {
  return (
    <div
      className="site-controls site-controls-expandable"
      role="group"
      aria-label={dict.common.appearanceAndLanguage}
    >
      <div className="site-controls-tray">
        <div className="site-controls-tray-inner">
          <ThemeToggle
            switchToLightLabel={dict.common.switchToLight}
            switchToDarkLabel={dict.common.switchToDark}
            className="capsule-button"
            iconSize={19}
          />
        </div>
      </div>
      <LanguageSwitcher currentLocale={locale} />
    </div>
  );
}
