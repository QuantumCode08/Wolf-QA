import type { ReactNode } from "react";

export const HelperComponent = (paragraphs: ReactNode, absolute: Boolean = true) => {
  return (
    <div className={`relative sm:${absolute ? "absolute" : "relative"} sm:left-1/8 md:left-1/4 w-full sm:w-3/4 md:w-1/2 mt-6 rounded bg-black p-2 pl-8 text-mindera`}>
      <span className="relative sm:absolute -left-2 -top-4 rounded bg-yellow-600 p-1 text-5xl text-white">
        ?
      </span>
      {paragraphs}
    </div>
  );
};
