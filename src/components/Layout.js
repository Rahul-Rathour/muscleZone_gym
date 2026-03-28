import StickyNavbar from "./StickyNavbar";
import { Footer } from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <StickyNavbar />

      <main className="">
        {children}
      </main>

      <Footer />
    </>
  );
}