const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();

  const socialMedia = [
    { name: "gmail", icon: "/svg/gmail.svg" },
    { name: "linkedin", icon: "/svg/linkedin.svg" },
    { name: "x", icon: "/svg/x.svg" },
    { name: "github", icon: "/svg/github.svg" },
  ];

  return (
    <footer className="">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-9 py-16">
        <div className="flex flex-col justify-start text-blue-500 gap-4">
          <h2 className="text-3xl million-feeling">Abil Khairi</h2>
          <span>© {year}</span>
        </div>

        <ul className="grid grid-cols-2 gap-6 text-blue-700">
          {socialMedia.map((social, index) => (
            <li key={index}>
              <a href="#" className="hover:text-gray-900">
                <img src={social.icon} alt={social.name} className="w-4 h-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
