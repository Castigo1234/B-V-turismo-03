import Image from 'next/image';

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/5519987662354?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20viagens%20da%20B%26V%20Turismo."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-40 group"
            title="Fale conosco no WhatsApp!"
        >
            <div className="relative w-20 h-20 animate-bounce hover:animate-none transition-all hover:scale-110">
                <Image
                    src="/assets/img/geral/mascote-whatsapp.png"
                    alt="WhatsApp"
                    fill
                    className="object-contain drop-shadow-2xl"
                />
            </div>
            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-gray-900 text-white text-sm py-2 px-4 rounded-lg whitespace-nowrap">
                    Fale conosco!
                    <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                </div>
            </div>
        </a>
    );
}
