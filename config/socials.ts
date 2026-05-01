import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@fayasnoushad",
    icon: Icons.gitHub,
    link: "https://github.com/fayasnoushad",
  },
  {
    name: "LinkedIn",
    username: "Fayas",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/fayasnoushad",
  },
  {
    name: "Telegram",
    username: "@fayasnoushad",
    icon: Icons.telegram,
    link: "https://telegram.me/fayasnoushad",
  },
  {
    name: "Gmail",
    username: "thefayasnoushad",
    icon: Icons.gmail,
    link: "mailto:thefayasnoushad@gmail.com",
  },
];
