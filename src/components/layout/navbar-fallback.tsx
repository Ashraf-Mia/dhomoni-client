import Logo from "./logo";

export default function NavbarFallback() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Logo />
      </div>
    </header>
  );
}
