import { Title } from "../shared/Title";
import { Paragraph } from "../shared/Paragrahp";
import { services } from "../../utils/services-data";
import { Service } from "../cards/Service";
import { Container } from "../shared/Container";

export const Services = () => {
  return (
    <section id="services">
      {" "}
      <Container className="space-y-10 md:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Title>Nuestros servicios de IA</Title>
          <Paragraph>
            Libera el potencial del aprendizaje automático avanzado, el
            procesamiento de lenguaje natural y la analítica predictiva.
            Nuestros servicios incluyen:
          </Paragraph>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, key) => (
            <Service
              key={key}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
