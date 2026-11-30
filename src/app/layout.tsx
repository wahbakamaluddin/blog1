import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { dmMono, poppins } from "@/src/styles/fonts";
import "@/src/styles/globals.css";
import SideNav from "@/src/components/layout/sidenav/sidenav";
import Breadcrumb from "@/src/components/layout/Breadcrumb";
import MobileTopBar from "@/src/components/layout/MobileTopBar";
import { getBlogPosts } from "@/src/lib/post-utils";
import { ThemeProvider } from "@/src/components/layout/theme/ThemeProvider";
import { layout } from "@/src/styles/theme";


export const metadata: Metadata = {
  title: "Wahba Kamaluddin",
  description: "Portfolio and Blog of Wahba Kamaluddin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const postTitles = Object.fromEntries(
    getBlogPosts().map((post) => [`/writing/${post.slug}`, post.metadata.title])
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.className} ${dmMono.variable} antialiased`} 
      >
        <ThemeProvider>
          <div 
            className="flex flex-col h-screen md:flex-row bg-neutral-100/50 dark:bg-black/20 text-gray-900 dark:text-gray-100 dot-pattern"
          >
            <MobileTopBar />
            <div className={layout.sidebar}>
              <SideNav />
            </div>
            <div className={layout.mainArea}>
              <div className={layout.contentContainer}>
                <Breadcrumb titles={postTitles} />
                {children}      
              </div>
            </div>
          </div>
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
