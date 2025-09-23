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
              Comienza tu propia{" "}
              <span className="text-transparent bg-clip-text color-gradient">
                negocio de IA
              </span>{" "}
            </h1>
            <Paragraph className="pt-10">
              Comienza hoy mismo tu negocio de IA con nuestros recursos y
              soporte integral. Ya seas una emprendedora con experiencia o estés
              dando tus primeros pasos, tenemos todo lo que necesitas para
              triunfar en la industria de la inteligencia artificial.
            </Paragraph>
            <div className="mx-auto pt-10 max-w-md sm:max-w-xl dark:text-white">
              <Button className="font-semibold">Contáctanos</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
