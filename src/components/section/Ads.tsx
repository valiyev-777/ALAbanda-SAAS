import Container from "../Container";
import { Button } from "../ui/button";

const Ads = () => {
  return (
    <div className=" bg-green-700 w-full py-14">
      <Container>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-semibold font-dosis text-2xl text-white">
              Have you fallen in love with Alabanda?
            </h1>
            <p className="text-sm text-white/60 font-dosis">
              Asymmetrical quinoa stumptown blog, YOLO XOXO trust fund selfies
              aesthetic dreamcatcher Helvetica 8-bit.
            </p>
          </div>
          <div>
            <Button className="bg-white text-green-700 w-[200px] h-13 rounded-none border-none">
              BUY IT NOW
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Ads;
