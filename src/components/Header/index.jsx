import TopBar from "./TopBar";
import NavBar from "./NavBar";

// The whole header (top bar + navbar) is one sticky block,
// so page content never hides underneath it on any screen size.
function Header() {
  return (
    <header className="site-header">
      <TopBar />
      <NavBar />
    </header>
  );
}

export default Header;