import { MotionConfig } from "motion/react";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  // reducedMotion="user": OS의 '동작 줄이기' 설정을 따름
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
