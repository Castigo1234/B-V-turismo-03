import Image from 'next/image';
import { IdCard, CheckCircle, Laptop, CreditCard, Smartphone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-vinho-escuro text-white py-6 border-t border-white/10">
            <div className="container mx-auto px-5 max-w-[1200px]">
                <div className="grid md:grid-cols-3 gap-2 items-center">

                    {/* Coluna 1: Dados (Alinhado à Esquerda) */}
                    <div className="text-left space-y-2">
                        <div>
                            <h3 className="font-playfair text-lg font-bold mb-1 text-creme">B&V Turismo</h3>
                            <div className="text-[15px] text-gray-200 space-y-1">
                                <p className="flex items-center gap-2">
                                    <IdCard className="w-4 h-4 text-yellow-400" />
                                    CNPJ: 59.703.809/0001-22
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Cadastur Regularizado
                                </p>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-1">Pagamento</h4>
                            <div className="flex gap-3 text-sm text-gray-300">
                                <span className="flex items-center gap-1"><CreditCard className="w-4 h-4 text-green-400" /> Pix</span>
                                <span className="flex items-center gap-1"><CreditCard className="w-4 h-4 text-yellow-400" /> Cartão até 10x</span>
                            </div>
                        </div>
                    </div>

                    {/* Coluna 2: Identidade Visual (Centralizado) */}
                    <div className="flex flex-col items-center justify-center space-y-1">
                        <div className="relative w-28 h-14 opacity-90 hover:opacity-100 transition-opacity">
                            <Image
                                src="/assets/img/geral/cadastur.png"
                                alt="Cadastur"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-xs uppercase tracking-widest text-white/40">Agência 100% Digital</span>
                    </div>

                    {/* Coluna 3: Contato (Alinhado à Direita) */}
                    <div className="text-left md:text-right space-y-2">
                        <h3 className="font-playfair text-lg font-bold mb-1 text-creme">Fale Conosco</h3>
                        <div className="flex flex-col md:items-end space-y-1">
                            <a href="https://wa.me/5519987662354" target="_blank" className="flex items-center gap-2 group transition-all text-[15px] text-gray-200 hover:text-white">
                                <Smartphone className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform" />
                                +55 (19) 98766-2354
                            </a>
                            <a href="mailto:contato@bvturismo.com.br" className="flex items-center gap-2 group transition-all text-[15px] text-gray-200 hover:text-white">
                                <Mail className="w-4 h-4 text-yellow-400 group-hover:scale-110 transition-transform" />
                                contato@bvturismo.com.br
                            </a>
                        </div>
                    </div>

                </div>

                {/* Copyright Compacto */}
                <div className="mt-4 pt-4 border-t border-white/10 text-center">
                    <p className="text-xs text-white/40">&copy; 2026 B&V Turismo. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
