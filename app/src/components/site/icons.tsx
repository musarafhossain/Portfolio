import {
  BehanceIcon,
  DribbbleIcon,
  Facebook01Icon,
  Github01Icon,
  Globe02Icon,
  InstagramIcon,
  Linkedin01Icon,
  Mail01Icon,
  NewTwitterIcon,
  TelegramIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/** Icon keys the admin can pick for a social link. */
export const SOCIAL_ICONS = {
  github: Github01Icon,
  linkedin: Linkedin01Icon,
  twitter: NewTwitterIcon,
  facebook: Facebook01Icon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  dribbble: DribbbleIcon,
  behance: BehanceIcon,
  telegram: TelegramIcon,
  whatsapp: WhatsappIcon,
  email: Mail01Icon,
  website: Globe02Icon,
} as const;

export type SocialIconKey = keyof typeof SOCIAL_ICONS;

export function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  const icon = SOCIAL_ICONS[name as SocialIconKey] ?? Globe02Icon;
  return <HugeiconsIcon icon={icon} size={size} />;
}
