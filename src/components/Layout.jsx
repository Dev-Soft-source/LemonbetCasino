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
        <div className="flex-1 w-[78vw] ml-16 mt-[80px] px-4">
          <main className="max-w-[1600px] mx-auto pr-6 pl-12">{children}</main>
          {/* FOOTER */}
          <Footer />
        </div>
      </div>

      {/* ────────────────────────────────────────────── */}
      {/* BOTTOM MENU (MOBILE ONLY) */}
      {/* ────────────────────────────────────────────── */}
    </div>
  );
};
