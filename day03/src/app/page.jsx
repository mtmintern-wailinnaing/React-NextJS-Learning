import Image from "next/image";
import { Suspense } from "react";
import Profile from "./ui/profile";

export default function Home() {
  return (
    <Suspense fallback={<div>Loading Profile....</div>}>
      <Profile />
    </Suspense>
  );
}
