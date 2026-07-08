import { useState } from "react";
import type { ReactNode } from "react";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";


type LayoutProps = {
  children: ReactNode;
  transparentNav?: boolean;
};

export function Layout({
  children,
  transparentNav,
}: LayoutProps) {
 

  return (
    <div className="min-h-screen flex flex-col bg-background">

      <Navbar />

      <main
        className={`flex-1 ${
          transparentNav ? "" : "pt-16 md:pt-20"
        }`}
      >
        {children}
      </main>
            <FloatingButtons />

      {/* Global Booking Modal */}
      

      <Footer />

    </div>
  );
}