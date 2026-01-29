import Image from 'next/image';
import { IdCard, CheckCircle, Laptop, CreditCard, Smartphone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-vinho-escuro text-white py-12">
            <div className="container mx-auto px-5 max-w-[1200px]">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Coluna 1: Dados + Pagamento */}
                    <div className="space-y-6">
                        {/* Dados da Empresa */}
                        <div>
                            <h3 className="font-playfair text-xl font-bold mb-4">Dados B&V Turismo</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <IdCard className="text-yellow-400 mr-3 w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm">
                                        <strong>CNPJ:</strong> 59.703.809/0001-22
                                    </span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="text-green-400 mr-3 w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm">
                                        Credenciada pelo <strong>Ministério do Turismo</strong>
                                    </span>
                                </li>
                                <li className="flex items-start">
                                    <Laptop className="text-blue-400 mr-3 w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm">Agência 100% Digital</span>
                                </li>
                            </ul>
                        </div>

                        {/* Pagamento */}
                        <div>
                            <h3 className="font-semibold mb-3">Formas de Pagamento</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center text-sm">
                                    <CreditCard className="text-green-400 mr-2 w-5 h-5" /> Pix
                                </li>
                                <li className="flex items-center text-sm">
                                    <CreditCard className="text-yellow-400 mr-2 w-5 h-5" /> Cartão de Crédito em até 10x
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Coluna 2: Contato */}
                    <div>
                        <h3 className="font-playfair text-xl font-bold mb-4">Contato</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <Smartphone className="text-green-400 mr-3 w-5 h-5 flex-shrink-0" />
                                <span className="text-sm">+55 (19) 98766-2354</span>
                            </li>
                            <li className="flex items-start">
                                <Mail className="text-yellow-400 mr-3 w-5 h-5 flex-shrink-0" />
                                <span className="text-sm">contato@bvturismo.com.br</span>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3: Certificação Cadastur */}
                    <div className="flex items-center justify-center md:justify-end">
                        <div className="relative w-32 h-32">
                            <Image
                                src="/assets/img/geral/cadastur.png"
                                alt="Cadastur - Ministério do Turismo"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/70">
                    <p>&copy; 2026 B&V Turismo. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
