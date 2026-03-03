import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { menuData } from '../data/menu';
import { ChevronRight, Utensils } from 'lucide-react';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);

  const activeData = menuData.find(c => c.id === activeCategory);

  return (
    <section id="cardapio" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-4">
            Nosso Menu
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
            Sabores para todos os momentos
          </h2>
          <p className="text-stone-600 text-lg">
            Do café da manhã ao jantar, temos opções deliciosas preparadas com carinho.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Categories Sidebar (Desktop) / Scrollable (Mobile) */}
          <div className="lg:w-1/4">
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 scrollbar-hide">
              {menuData.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all whitespace-nowrap lg:whitespace-normal ${
                    activeCategory === category.id
                      ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20'
                      : 'bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Utensils className={`w-5 h-5 ${activeCategory === category.id ? 'text-white' : 'text-amber-600'}`} />
                  <span className="font-medium">{category.title}</span>
                  {activeCategory === category.id && (
                    <ChevronRight className="w-4 h-4 ml-auto hidden lg:block" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="lg:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100"
              >
                <div className="flex justify-between items-end mb-8 border-b border-stone-100 pb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-stone-900">
                      {activeData?.title}
                    </h3>
                    {activeData?.note && (
                      <p className="text-amber-600 text-sm mt-2 font-medium bg-amber-50 inline-block px-3 py-1 rounded-lg">
                        {activeData.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {activeData?.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start group border-b border-stone-50 pb-4 last:border-0 last:pb-0">
                      <div className="pr-4">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-stone-800 group-hover:text-amber-600 transition-colors">
                            {item.name}
                          </h4>
                          {item.code && (
                            <span className="text-[10px] text-stone-400 font-mono bg-stone-100 px-1.5 py-0.5 rounded">
                              {item.code}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-sm text-stone-500 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="text-amber-700 font-bold whitespace-nowrap bg-amber-50 px-3 py-1 rounded-lg text-sm">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
