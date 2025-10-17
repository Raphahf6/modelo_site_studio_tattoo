import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Users, Clock } from "lucide-react";

export default function About() {
  return (
    <section id="sobre" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">Sobre o Artista</h2>
            <p className="text-muted-foreground mb-6">
              Com mais de 10 anos de experiência em arte corporal, nosso estúdio 
              se dedica a criar tatuagens que contam histórias únicas. Cada projeto 
              é tratado com atenção aos detalhes e paixão pela arte.
            </p>
            <p className="text-muted-foreground mb-8">
              Especializado em diversos estilos, desde o tradicional até o contemporâneo, 
              trabalhamos junto com você para transformar sua visão em realidade. 
              Priorizamos a qualidade, higiene e sua satisfação em cada trabalho.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="mb-1">10+ Anos</h3>
                <p className="text-muted-foreground text-sm">De Experiência</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="mb-1">500+</h3>
                <p className="text-muted-foreground text-sm">Clientes Satisfeitos</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="mb-1">100%</h3>
                <p className="text-muted-foreground text-sm">Dedicação</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden aspect-square lg:aspect-auto lg:h-[600px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1608666599953-b951163495f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBzdHVkaW98ZW58MXx8fHwxNzYwNzE1ODQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Estúdio de tatuagem"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
