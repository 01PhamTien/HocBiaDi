import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout({ children }) {
  return (
    <div className="app-shell glass-shell">
      <div className="app-background-layer" />

      <Header />

      <main className="app-main">
        <div className="app-container">
          <div className="content-wrapper glass-content">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}