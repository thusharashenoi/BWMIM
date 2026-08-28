"use client";

import { MemberChrome } from "@/components/layout/member-chrome";

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return <MemberChrome>{children}</MemberChrome>;
}
