import { useState } from "react";
import Container from "../Container";
import image1 from "@/assets/icons/comments.png";

const testemonialSlides = [
  {
    title: "-John Doe",
    comment:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
    imageForTestemonial: image1,
  },
  {
    title: "-Helooso roman",
    comment:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, .",
    imageForTestemonial: image1,
  },
  {
    title: "Bake Rio",
    comment: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    imageForTestemonial: image1,
  },
];

const Testemonial = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  return (
    <div className="py-10">
      <Container>
        {/* Main Content */}
        <div className="relative w-full h-[480px]  overflow-hidden">
          <div className=" flex flex-col items-center justify-center mb-8">
            <img
              className="mt-25 mb-20"
              src={testemonialSlides[currentSlide].imageForTestemonial}
              alt={testemonialSlides[currentSlide].title}
            />

            <h1 className="text-2xl">
              {testemonialSlides[currentSlide].title}
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium font-dosis leading-relaxed transition-all duration-500 ease-in-out mt-2.5 mb-15">
              {testemonialSlides[currentSlide].comment}
            </p>

            {/* Pagination Dots */}
            <div className="flex space-x-3">
              {testemonialSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    idx === currentSlide
                      ? "bg-emerald-400"
                      : "border-2 border-emerald-400 hover:bg-emerald-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Testemonial;
