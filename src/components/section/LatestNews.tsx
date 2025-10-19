import Container from "../Container";
import iconInfo from "@/assets/icons/infoIcon.png";
import news1 from "@/assets/images/news-1.png";
import news2 from "@/assets/images/news-2.png";
import news3 from "@/assets/images/news-3.png";
import news4 from "@/assets/images/news-4.png";
import news5 from "@/assets/images/news-5.png";
import news6 from "@/assets/images/news-6.png";
import news7 from "@/assets/images/news-7.png";
import news8 from "@/assets/images/news-8.png";

const newsData = [
  { title: "Simply Dummy", image: news2 },
  { title: "Lorem Ipsum", image: news1 },
  { title: "Printing", image: news3 },
  { title: "Standart Dummy", image: news4 },
  { title: "Lorem Ipsum", image: news5 },
  { title: "Simply Dummy", image: news6 },
  { title: "Printing", image: news7 },
  { title: "Standart Dummy", image: news8 },
];

const LatestNews = () => {
  return (
    <section className="py-16 bg-[#faf6e7]">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-dosis text-slate-800 mb-2">
            Latest News
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto" />
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {newsData.map((item, idx) => (
            <div
              key={idx}
              className="relative group bg-white rounded-sm overflow-hidden shadow-md border border-transparent hover:border-green-600 transition-all duration-300 mb-6 break-inside-avoid"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end">
                {/* Overlay only on hover */}
                <div className="absolute inset-0 bg-green-600/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <img src={iconInfo} alt="info" />
                </div>
                {/* Title Bar */}
                <div className="relative z-20">
                  <div className="px-4 py-2 bg-white/90 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 font-dosis font-semibold text-base md:text-lg">
                    {item.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default LatestNews;
