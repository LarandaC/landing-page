import { Container } from "../shared/Container";
import { Title } from "../shared/Title";

const logos = ["discord", "openai", "paypal", "spotify", "youtube"];

export const Brands = () => {
  return (
    <section>
      <Container className="space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <Title>Trusted By Industry Leaders</Title>
        </div>
        <div className="flex justify-center flex-wrap gap-4">
          {logos.map((logo, Key) => (
            <div
              key={Key}
              className="p-5 sm:p-5 rounded-xl bg-body border border-box-border group"
            >
              <img
                src={`src/assets/logos/${logo}.png`}
                alt={logo}
                width="150"
                height="100"
                className="h-7 sm:h-10 m-auto ease-linear duration-300 grayscale group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
