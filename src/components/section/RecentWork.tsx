import Container from "../Container";
import { Card } from "../ui/card";
import workImg1 from "@/assets/images/work-img1.png";
import workImg2 from "@/assets/images/work-img2.png";
import workImg3 from "@/assets/images/work-img3.png";
import workImg4 from "@/assets/images/work-img4.png";
import iconInfo from "@/assets/icons/infoIconGreen.png";
import search from "@/assets/icons/search.png";
import sectionBg from "@/assets/banner/bg-img-2.png";

const RecentData = [
  {
    title: "Lorem Ipsum",
    image: workImg1,
    link: "#",
  },
  {
    title: "Simply Dummy",
    image: workImg2,
    link: "#",
  },
  {
    title: "Printing",
    image: workImg3,
    link: "#",
  },
  {
    title: "Standart Dummy",
    image: workImg4,
    link: "#",
  },
];

const RecentWork = () => {
  return (
    <section
      className="py-16 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${sectionBg})` }}
    >
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-dosis text-slate-800 mb-2">
            Recent Works
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {RecentData.map((item, idx) => (
            <Card
              key={idx}
              className="group p-0 overflow-hidden bg-white/80 shadow-lg border-0 relative hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0  flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 flex items-center justify-center">
                    <img src={iconInfo} alt="info" className="w-10 h-10" />
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center text-green-700 transition-colors">
                    <img src={search} alt="forward" className="w-10 h-10" />
                  </button>
                </div>
              </div>
              <div className="py-4 text-center">
                <span className="text-green-700 font-semibold text-lg font-dosis mr-1">
                  //
                </span>
                <span className="font-semibold text-lg font-dosis">
                  {item.title}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RecentWork;
