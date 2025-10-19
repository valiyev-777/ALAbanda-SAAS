import Container from "../Container";
import AboutImage from "@/assets/images/about-img.png";
import AboutCamera from "@/assets/icons/camera.png";
import { Button } from "../ui/button";

function About() {
  return (
    <section className="py-10 md:py-20">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
        {/* IMAGE SECTION */}
        <div className="relative group w-full md:w-1/2 max-w-[500px] mx-auto">
          <img
            src={AboutImage}
            alt="about"
            className="w-full h-auto max-h-[500px] object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="w-10 h-10 flex items-center justify-center">
              <img src={AboutCamera} alt="camera" className="w-10 h-10" />
            </button>
          </div>
        </div>

        {/* TEXT SECTION */}
        <div className="w-full md:w-1/2 text-center md:text-left px-4 md:px-0">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-dosis text-slate-800 mb-4">
              Tales of a Tiger
            </h2>
            <div className="w-24 sm:w-32 md:w-40 h-2 bg-green-600 mx-auto md:mx-0" />
          </div>

          <div className="max-w-[530px] mx-auto md:mx-0">
            <p className="font-dosis text-base sm:text-lg md:text-xl leading-relaxed">
              Turnip greens yarrow ricebean rutabaga endive cauliflower.
              Kohlrabi radish okra azuki bean corn fava bean mustard tigernut
              broccoli and quinoa beets.{" "}
              <span className="text-green-500">Love cherries</span> green
              heaven.
            </p>

            <p className="pt-6 md:pt-8 font-dosis text-base sm:text-lg md:text-xl leading-relaxed">
              Pea horseradish azuki bean lettuce avocado asparagus okra.
              Kohlrabi radish okra azuki bean corn.
            </p>

            <Button className="mt-8 bg-green-700 text-white w-full sm:w-[220px] md:w-[250px] h-12 md:h-13 rounded-none border-none">
              WATCH THE VIDEO
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
