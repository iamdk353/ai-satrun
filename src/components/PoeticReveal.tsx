import { useRef } from "react";
import { TextGenerateEffect } from "../../components/ui/text-generate-effect";

const words =
  "SATURN CALLS TO THOSE WHO DARE ITS MYSTERIES HIDDEN WITHIN RINGS AND SHADOW";

export default function PoeticReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="flex items-center justify-center"
      style={{ minHeight: "120vh" }} // IMPORTANT: ensure scroll space
    >
      <TextGenerateEffect
        words={words}
        className="max-w-5xl mx-auto text-center flex flex-wrap justify-center gap-x-5 gap-y-2"
      />
    </section>
  );
}
