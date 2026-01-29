import Image from 'next/image';

interface TravelCardProps {
    image: string;
    title: string;
    date: string;
    included: string;
    icon: string;
    onViewDetails: () => void;
}

export default function TravelCard({ image, title, date, included, icon, onViewDetails }: TravelCardProps) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
            {/* Imagem */}
            <div className="relative h-64 overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            {/* Conteúdo */}
            <div className="p-6">
                <h3 className="font-playfair text-2xl text-vinho-escuro mb-4 font-bold">{title}</h3>

                <div className="space-y-3 mb-6">
                    <p className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-vermelho-terra flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <strong className="mr-2">Data:</strong> {date}
                    </p>
                    <p className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 mr-3 text-vermelho-terra flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <strong className="mr-2">Incluso:</strong> {included}
                    </p>
                </div>

                {/* Botão */}
                <button
                    onClick={onViewDetails}
                    className="w-full bg-vermelho-terra hover:bg-vinho text-white font-semibold py-3 px-6 rounded-full uppercase tracking-wide transition-all duration-300 hover:shadow-lg"
                >
                    Ver Detalhes
                </button>
            </div>
        </div>
    );
}
