import Container from "../Container";
import image1 from "@/assets/icons/development.png";
import image2 from "@/assets/icons/SEOIcons.png";
import image3 from "@/assets/icons/socialmedia.png";
import image4 from "@/assets/icons/stragey.png";
import image5 from "@/assets/icons/desing.png";
import image6 from "@/assets/icons/products.png";
import image7 from "@/assets/icons/digital.png";
import image8 from "@/assets/icons/contentW.png";

const servicesData = [
  {
    title: " Development",
    description: "Building responsive and user-friendly websites.",
    link: "/web-development",
    image: image1,
  },
  {
    title: "ANALYTICS",
    description: "Creating intuitive mobile applications for iOS and Android.",
    link: "/mobile-app-development",
    image: image2,
  },
  {
    title: "SOCIAL MEDIA",
    description: "Designing engaging user interfaces and experiences.",
    link: "/ui-ux-design",
    image: image3,
  },
  {
    title: "STRATEGY",
    description: "Promoting brands through digital channels.",
    link: "/digital-marketing",
    image: image4,
  },
  {
    title: "DESING & UX",
    description: "Optimizing websites for better search engine visibility.",
    link: "/seo-services",
    image: image5,
  },
  {
    title: "PRODUCTS",
    description: "Optimizing websites for better search engine visibility.",
    link: "/seo-services",
    image: image6,
  },
  {
    title: "DIGITAL ADVERTISING",
    description: "Promoting brands through digital channels.",
    link: "/digital-marketing",
    image: image7,
  },
  {
    title: "CONTENT PRODUCTION",
    description: "Optimizing websites for better search engine visibility.",
    link: "/seo-services",
    image: image8,
  },
];

const Services = () => {
  return (
    <div className="py-10 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start md:items-center">
          {/* LEFT TEXT SECTION */}
          <div className="flex flex-col justify-center text-center md:text-left px-4 md:px-0">
            <h1 className="text-xl sm:text-2xl lg:text-3xl text-[#4A4A4A] font-dosis leading-snug">
              From an idea to an unforgettable and measurable digital
              experience.
            </h1>

            <div className="w-20 sm:w-28 md:w-32 h-2 bg-green-950 mb-6 mt-6 mx-auto md:mx-0" />

            <p className="text-[#797979] font-dosis text-sm sm:text-base md:text-lg leading-relaxed">
              Integrating flawless production, cutting edge{" "}
              <br className="hidden sm:block" />
              technology and meticulous performance{" "}
              <br className="hidden sm:block" />
              measuring,
            </p>
          </div>

          {/* SERVICES GRID SECTION */}
          <div className="md:col-span-2 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  className="relative flex flex-col items-center justify-center border border-green-400 p-6 rounded-md overflow-hidden hover:shadow-lg group bg-white transition-all duration-200 h-full min-h-[220px]"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="mx-auto h-16 mb-4"
                  />
                  <h3 className="text-center text-base sm:text-lg font-semibold text-slate-800">
                    {service.title}
                  </h3>

                  {/* Hover overlay */}
                  <div className="hidden group-hover:flex flex-col justify-center items-center absolute inset-0 bg-white bg-opacity-90 backdrop-blur-sm p-4 transition-all duration-300">
                    <p className="text-gray-600 mb-4 text-center text-sm sm:text-base">
                      {service.description}
                    </p>
                    <a
                      href={service.link}
                      className="text-green-600 font-medium hover:underline"
                    >
                      Full View →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Services;
