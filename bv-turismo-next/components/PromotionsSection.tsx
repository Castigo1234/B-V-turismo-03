'use client';

import { motion } from 'framer-motion';
import { Crown, Bus, Gift } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PromotionsSection() {
    return (
        // AJUSTE 1: Reduzi o padding vertical (py-8 md:py-12) para diminuir margens
        <section className="py-8 md:py-12 bg-[#380e12] overflow-hidden" id="promocoes">

            <div className="container mx-auto px-6 max-w-[1100px]">

                {/* TÍTULO DA SESSÃO */}
                {/* Reduzi a margem inferior (mb-8 md:mb-12) para aproximar do conteúdo */}
                <motion.h2
                    className="font-playfair text-3xl md:text-5xl text-center text-white mb-8 md:mb-12 tracking-wide"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    PROMOÇÕES B&V TURISMO
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

                    {/* === COLUNA DA ESQUERDA: GRUPO VIP === */}
                    {/* AJUSTE 2: Removi 'md:items-end' e 'md:text-right'.
                        Agora está 'items-center text-center' fixo. A coroa fica centralizada no texto. */}
                    <motion.div
                        className="flex flex-col items-center text-center"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Ícone da Coroa */}
                        <motion.div
                            className="mb-4" // Margem levemente reduzida
                            whileHover={{ rotate: 10, scale: 1.1 }}
                        >
                            <Crown className="w-12 h-12 md:w-16 md:h-16 text-[#FFD700] fill-[#FFD700]" />
                        </motion.div>

                        {/* Título */}
                        <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                            Faça Parte do Nosso<br />
                            Grupo VIP!
                        </h3>

                        {/* Descrição */}
                        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-[400px] mb-8">
                            Descontos especiais estão esperando por você!
                            Participe do nosso grupo VIP e fique por dentro das
                            melhores promoções e ofertas exclusivas!
                        </p>

                        {/* Botão */}
                        <Button
                            asChild
                            className="w-full max-w-[380px] bg-[#FFD700] hover:bg-[#E6C200] text-[#380e12] font-bold text-sm md:text-base py-7 rounded-xl uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
                        >
                            <a href="https://l1nk.dev/QXwN2" target="_blank" rel="noopener noreferrer">
                                <Crown className="w-6 h-6 mr-3" /> ENTRE AGORA NO GRUPO!
                            </a>
                        </Button>
                    </motion.div>


                    {/* === COLUNA DA DIREITA: CARTÃO FIDELIDADE === */}
                    <motion.div
                        className="relative flex justify-center" // Centralizei o card também para ficar simétrico
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {/* Selo Flutuante (Badge) */}
                        <motion.div
                            className="absolute -top-6 -right-2 md:-right-4 z-20 bg-gradient-to-br from-[#FFD700] to-[#FFA500] text-white w-20 h-20 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(255,215,0,0.6)] border-4 border-white/20"
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Gift className="w-6 h-6 md:w-8 md:h-8 mb-1 text-white drop-shadow-md" />
                            <span className="text-[9px] md:text-[11px] font-bold leading-tight drop-shadow-md">
                                10ª VIAGEM<br />GRÁTIS!
                            </span>
                        </motion.div>

                        {/* Cartão Vermelho */}
                        <Card className="bg-[#D63D32] border-b-8 border-[#B52B21] border-t-0 border-x-0 rounded-2xl shadow-2xl relative overflow-hidden w-full max-w-[450px]">

                            <CardContent className="p-6 md:p-8">
                                <div className="text-center mb-6 border-b border-white/30 pb-4">
                                    <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider">CARTÃO FIDELIDADE</h3>
                                    <p className="text-xs md:text-sm text-white/90 mt-2 uppercase font-medium">A CADA 9 VIAGENS, VOCÊ GANHA 1 BATE VOLTA!</p>
                                </div>

                                <div className="grid grid-cols-3 gap-3 md:gap-4">
                                    {[...Array(9)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="aspect-[4/3] bg-white/20 rounded-lg flex items-center justify-center border-2 border-white/10 hover:bg-white/30 transition-colors"
                                        >
                                            <Bus className="w-6 h-6 md:w-9 md:h-9 text-white" />
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}