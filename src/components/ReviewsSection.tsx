import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  details: string;
  time: string;
  content: string;
  rating: number;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Jesse Santos almeida",
    details: "4 avaliações",
    time: "um mês atrás",
    content: "A colaboradora Beatriz do caixa se mostrou uma profissional digna de elogios e futuras oportunidades, visto que foi pronta em atender de imediato a todas as minhas necessidades. Está de parabéns pessa incrível.",
    rating: 5
  },
  {
    id: 2,
    name: "Ricardo Ferrara",
    details: "Local Guide · 694 avaliações · 8.339 fotos",
    time: "um mês atrás",
    content: "Ótima padaria na Zona Norte de SP.",
    rating: 5
  },
  {
    id: 3,
    name: "Cristiane Moreno",
    details: "Local Guide · 7 avaliações · 3 fotos",
    time: "um mês atrás",
    content: "Já sou fã, ambiente aconchegante e comida deliciosa. Os atendentes são super educados e simpáticos.",
    rating: 5
  },
  {
    id: 4,
    name: "Marcia Oliveira",
    details: "2 avaliações",
    time: "um mês atrás",
    content: "Experiência boa, mas o prato que pedi demorou bastante e por ser prato do dia pensei que seria mais rápido.",
    rating: 4
  }
];

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <div className="flex items-center justify-center gap-2 text-amber-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </div>
          <p className="text-stone-600">
            A satisfação de quem nos visita é o nosso maior orgulho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col h-full relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-amber-100 rotate-180" />
              
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-stone-200 fill-stone-200'}`} 
                  />
                ))}
              </div>

              <p className="text-stone-700 mb-6 flex-grow text-sm leading-relaxed">
                "{review.content}"
              </p>

              <div className="mt-auto pt-4 border-t border-stone-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-lg shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm line-clamp-1">{review.name}</h4>
                    <p className="text-xs text-stone-400">{review.time}</p>
                  </div>
                </div>
                {review.details && (
                  <p className="text-[10px] text-stone-400 mt-2 truncate">
                    {review.details}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
