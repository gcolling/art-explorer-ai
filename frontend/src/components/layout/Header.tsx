import { Link, NavLink, useMatch } from "react-router";
import PageContainer from "./PageContainer";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Explore", to: "/explore" },
];

export default function Header() {
  const isArtworkDetail = useMatch("/artworks/:objectId") !== null;

  return (
    <header className="border-b border-border bg-background">
      <PageContainer>
        <div
          className="flex min-h-18 flex-wrap items-center
                     justify-between gap-x-6 gap-y-2 py-4
                     sm:grid sm:grid-cols-[1fr_auto_1fr]"
        >
          <Link
            to="/"
            className="relative z-30 font-display text-2xl font-semibold"
          >
            Art Explorer
          </Link>

          <nav
            aria-label="Main navigation"
            className="relative z-30 flex items-center gap-6"
          >
            {navigation.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `border-b-2 py-1 text-base font-semibold
                   transition-colors ${
                     isActive || (to === "/explore" && isArtworkDetail)
                       ? "border-accent text-accent"
                       : "border-transparent text-foreground hover:text-accent"
                   }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </PageContainer>
    </header>
  );
}
