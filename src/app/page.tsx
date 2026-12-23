import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { LandingPage } from "@/components/LandingPage";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let session = null;
  try {
    session = await getServerSession(authOptions);
  } catch (error) {
    console.error("Failed to read server session:", error);
  }

  if (!session) {
    return <LandingPage />;
  }

  return <HomeClient />;
}
