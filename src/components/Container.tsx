import { cn } from "@/lib/utils";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "max-w-screen-2xl mx-auto px-5 sm:px-8 md:px-15 lg:px-20 2xl:px-40",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Container;
