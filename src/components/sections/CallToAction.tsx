import { Button } from "../shared/Button";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragrahp";

export const CTA = () => {
  return (
    <section id="cta" className="pb-20 relative">
      <Container>
        <div className="relative rounded-2xl overflow-hidden">
          <div className="relative z-10 mx-auto max-w-xl text-center md:max-w-2xl py-8 md:py-10 px-6 md:px-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-heading-1">
              Quick start your own{" "}
              <span className="text-transparent bg-clip-text color-gradient">
                AI
              </span>{" "}
              business
            </h1>
            <Paragraph className="pt-10">
              Start building your AI business today with our comprehensive
              resources and support. Whether you're a seasoned entrepreneur or
              just starting out, we have everything you need to succeed in the
              AI industry.
            </Paragraph>
            <div className="mx-auto pt-10 max-w-md sm:max-w-xl dark:text-white">
              <Button className="font-semibold">Get in touch</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
