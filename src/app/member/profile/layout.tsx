"use client";

import { ProfileSubnav } from "@/components/member/back-link";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProfileSubnav />
      {children}
    </>
  );
}
