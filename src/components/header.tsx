interface HeaderProps {
  children: React.ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <nav className="mx-auto w-section-nav">
      <div className="w-full flex justify-between items-center">{children}</div>
    </nav>
  );
}
