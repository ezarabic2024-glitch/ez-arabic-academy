import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="site">
      <Header />

      <main className="site-main">
        {children}
      </main>

      <Footer />
    </div>
  );
}