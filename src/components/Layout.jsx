import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export const Layout = ({children}) => {
  return (
    <div className="min-h-screen bg-[#15171e] flex flex-col">
      {/* HEADER */}
      <Header />

      <div className="flex flex-1">
        {/* SIDEBAR */}
        <Sidebar />

        {/* CONTENT AREA */}
        <div className="flex-1 w-[78vw] ml-16 mt-[80px] px-4">{children}</div>
      </div>

      {/* FOOTER */}
      <Footer />

      {/* ────────────────────────────────────────────── */}
      {/* BOTTOM MENU (MOBILE ONLY) */}
      {/* ────────────────────────────────────────────── */}
    </div>
  );
};
