import Container from "../Container";
import logo from "@/assets/icons/FooterLogo.png";
import toUp from "@/assets/icons/goup.png";
import {
  FaFacebookF,
  FaGooglePlusG,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";

const icons = [
  { icon: <FaFacebookF />, link: "https://facebook.com" },
  { icon: <FaGooglePlusG />, link: "https://google.com" },
  { icon: <FaTwitter />, link: "https://twitter.com" },
  { icon: <FaPinterestP />, link: "https://pinterest.com" },
];

const footerSections = [
  {
    title: "CONTACT US",
    items: [{ label: "+90 555 55 66" }, { label: "aristotheme@gmail.com" }],
  },
  {
    title: "ADDRESS",
    items: [
      { label: "Papatya Sok. No:33" },
      { label: "Koycegiz, Mugla / TURKEY" },
    ],
  },
  {
    title: "HELP",
    items: [
      { label: "What is Alabanda?" },
      { label: "How to install it?" },
      { label: "How to customize it?" },
      { label: "FAQ" },
    ],
  },
  {
    title: "MENU",
    items: [{ label: "Terms & Conditions" }, { label: "Terms of Use" }],
  },
];

const Footer = () => {
  return (
    <div>
      {/* HEADER LINE */}
      <div className="h-[90px] bg-gradient-to-b from-white from-50% to-green-700 to-50% flex items-center justify-center">
        <Container>
          <img
            src={logo}
            alt="logo"
            className="h-[70px] sm:h-[80px] md:h-[90px] mx-auto"
          />
        </Container>
      </div>

      {/* MAIN FOOTER */}
      <div className="bg-green-700 py-12 sm:py-16 md:py-20">
        <Container>
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-white text-center font-semibold leading-snug">
            We’d love to hear all about your project.{" "}
            <br className="hidden sm:block" />
            Get in touch with us.
          </h1>

          {/* Social icons row */}
          <div className="flex justify-center items-center flex-wrap divide-x divide-white/30 border-y border-white/30 w-full max-w-4xl mx-auto mt-10 sm:mt-16">
            {icons.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[60px] sm:min-w-[100px] flex justify-center items-center text-white text-2xl h-14 transition-all duration-200 hover:bg-green-600"
              >
                {item.icon}
              </a>
            ))}
          </div>

          {/* Footer grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-16 px-4 sm:px-0">
            {footerSections.map((section, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <h3 className="text-lg font-semibold mb-4 text-white border-b border-white/40 pb-2 inline-block sm:block">
                  {section.title}
                </h3>
                <ul className="space-y-2 mt-2">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 hover:text-white cursor-pointer transition"
                    >
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* COPYRIGHT */}
      <div className="bg-white text-black py-3 border-t border-gray-200">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="text-sm sm:text-base flex flex-wrap justify-center gap-2">
              <span>Copyright © 2014</span>
              <span className="text-green-600 font-medium">AristoTheme</span>
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm hover:text-green-700 transition flex items-center gap-2"
            >
              <span>BACK TO TOP</span>
              <img src={toUp} alt="toUp" className="w-4 h-4" />
            </button>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Footer;
