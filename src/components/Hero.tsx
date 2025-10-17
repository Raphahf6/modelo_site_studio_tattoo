import { motion } from "motion/react";
import { Button } from "./ui/button";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center px-4 pt-20"
    >
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight">
            INK STUDIO
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Arte impressa na pele. Transformando ideias em tatuagens únicas e inesquecíveis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => scrollToSection("galeria")}
              className="text-lg px-8"
            >
              Ver Galeria
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection("contato")}
              className="text-lg px-8"
            >
              Agendar Consulta
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
