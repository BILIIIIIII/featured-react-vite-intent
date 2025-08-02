const Navbar = () => {
  const links = [
    { name: "Home", href: "home", icon: "<IconHome />" },
    { name: "About", href: "about", icon: "<IconCircleInfo />" },
    { name: "Work", href: "work", icon: "<IconRocket />" },
  ];

  return (
    <header className="transparent sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <div className="text-xl font-semibold overflow-hidden ">
          <img
            src="./webp/A_GianoDisplay_dark.webp"
            alt="logo"
            className="w-12 h-12 object-cover "
          />
        </div>
        <ul className="flex space-x-4 text-xs text-blue-500">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.href} className="hover:text-blue-900">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
