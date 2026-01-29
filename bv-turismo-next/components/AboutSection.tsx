'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutSection() {
    return (
        <section className="pt-6 pb-12 md:pt-8 md:pb-16 bg-white">
            <div className="container mx-auto px-5 max-w-[1100px]">
                <motion.div
                    className="grid md:grid-cols-2 gap-10 items-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                >
                    {/* COLUNA DA IMAGEM */}
                    {/* Adicionei 'flex justify-center' para centralizar o card menor na coluna */}
                    <div className="flex justify-center md:justify-start">
                        <motion.div
                            /* MUDANÇAS AQUI:
                                1. max-w-[380px]: Trava a largura. O card não vai ficar gigante.
                                2. aspect-[3/4]: Proporção de retrato clássica (ótima para fotos de pessoas).
                                3. w-full: Ocupa até o limite do max-w.
                            */
                            className="relative w-full max-w-[350px] md:max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                        >
                            <Image
                                src="/assets/img/geral/barbara-veronica.png"
                                alt="Barbara e Veronica - Fundadoras da B&V Turismo"
                                fill
                                className="object-cover object-center"
                                /* MUDANÇAS DE QUALIDADE: */
                                quality={95} // Força qualidade alta
                                priority // Carrega com prioridade (melhora nitidez inicial)
                                sizes="(max-width: 768px) 100vw, 400px" // Avisa o navegador para não baixar versão gigante
                            />
                        </motion.div>
                    </div>

                    {/* COLUNA DE TEXTO (Sem alterações) */}
                    <motion.div
                        className="md:pl-6"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <motion.h2
                            className="font-playfair text-2xl md:text-3xl text-vinho-escuro mb-5"
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            Nossa História
                        </motion.h2>
                        <div className="space-y-4 text-gray-700 leading-relaxed">
                            <motion.p
                                className="text-base"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                Olá, somos a Barbara e a Veronica!
                            </motion.p>
                            <motion.p
                                className="text-sm"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                A B&V Turismo nasceu da nossa paixão por viajar e de um talento que todo mundo notava:
                                nós sempre organizávamos os melhores passeios em família.
                            </motion.p>
                            <motion.p
                                className="text-sm"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                            >
                                Um dia, resolvemos levar esse cuidado para o nível profissional. Nossa missão é simples:
                                queremos que mais pessoas possam conhecer lugares incríveis, sair da zona de conforto e
                                lembrar que a vida é para ser aproveitada, independente da idade.
                            </motion.p>
                            <motion.p
                                className="text-lg font-semibold text-vinho-escuro italic"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.7 }}
                            >
                                Vamos juntos?
                            </motion.p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}