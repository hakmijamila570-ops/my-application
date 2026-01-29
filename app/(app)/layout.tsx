import { ClerkProvider } from "@clerk/nextjs";
import SanityLive from "next-sanity/live/client-components/live";


function layout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <main>{children}</main>
      <SanityLive />
    </ClerkProvider>
  )
}

export default layout