'use client';

import { motion } from 'framer-motion';
import { Heart, Tag, Compass } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut" as const,
        },
    },
};

const iconVariants = {
    hover: {
        scale: 1.1,
        rotate: [0, -10, 10, -10, 0],
        transition: {
            duration: 0.4,
        },
    },
};

export default function AnimatedDiferenciais() {
    return (
        <section className="pt-12 pb-6 md:pt-16 md:pb-8 bg-white">
            <div className="container mx-auto px-5 max-w-[1100px]">
                <motion.h2
                    className="font-playfair text-2xl md:text-3xl text-center text-vinho-escuro mb-8"
                    initial={{ opacity: 0, y: -15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                >
                    Por que escolher a B&V Turismo?
                </motion.h2>

                <motion.div
                    className="grid md:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                >
                    {/* Card 1 */}
                    <motion.div
                        className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group"
                        variants={cardVariants}
                        whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    >
                        <motion.div
                            className="flex justify-center mb-4"
                            variants={iconVariants}
                            whileHover="hover"
                        >
                            <Heart className="w-12 h-12 text-vermelho-terra fill-vermelho-terra" />
                        </motion.div>
                        <h3 className="font-playfair text-xl text-vinho mb-3">Atendimento com Alma</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            Aqui, você fala com as donas. A Barbara e a Veronica cuidam de você desde a primeira mensagem
                            até o "até logo". Garantimos sua segurança e aproveitamento.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group"
                        variants={cardVariants}
                        whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    >
                        <motion.div
                            className="flex justify-center mb-4"
                            variants={iconVariants}
                            whileHover="hover"
                        >
                            <Tag className="w-12 h-12 text-vermelho-terra" />
                        </motion.div>
                        <h3 className="font-playfair text-xl text-vinho mb-3">Preço Justo, Valor Real</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            Nosso foco não é 'vender um produto', mas criar uma experiência. Oferecemos preços justos
                            para que você possa colecionar momentos, e não apenas destinos.
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group"
                        variants={cardVariants}
                        whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    >
                        <motion.div
                            className="flex justify-center mb-4"
                            variants={iconVariants}
                            whileHover="hover"
                        >
                            <Compass className="w-12 h-12 text-vermelho-terra" />
                        </motion.div>
                        <h3 className="font-playfair text-xl text-vinho mb-3">Roteiros Sempre Novos</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            Amamos novidade! Buscamos sempre destinos diferentes. Raramente repetimos uma viagem,
                            garantindo que cada passeio seja uma nova descoberta.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
