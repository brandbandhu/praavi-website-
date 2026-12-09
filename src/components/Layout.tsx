import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";
import MobileFooterMenu from "./MobileFooterMenu";
import ShopStory from "./ShopStory";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();
  const isInnerPage = pathname !== "/";
  const isFinanceManagementSystem = pathname.startsWith("/finance-management-system/fms");

  if (isFinanceManagementSystem) {
    return <>{children}</>;
  }

  const header = (
    <>
      <TopBar />
      <Navbar />
    </>
  );

  return (
    <div className={`min-h-screen bg-background text-foreground ${isInnerPage ? "internal-page" : ""}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-3 focus:text-foreground">
        Skip to main content
      </a>
      {isInnerPage && header}
      <main id="main-content" tabIndex={-1} className="pb-20 lg:pb-0">
        {!isInnerPage && (
          <>
            <ShopStory />
            {header}
          </>
        )}
        {children}
      </main>
      <Footer />
      <MobileFooterMenu />
      <FloatingButtons />
    </div>
  );
};

export default Layout;
