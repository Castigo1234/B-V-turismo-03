import Image from 'next/image';

export default function GallerySection() {
    const galleryItems = [
        {
            src: 'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=800&auto=format&fit=crop&q=60',
            alt: 'Viajante explorando',
            label: 'Alegria Compartilhada',
            tall: true
        },
        {
            src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2621&auto=format&fit=crop',
            alt: 'Viagem de ônibus',
            label: 'Conforto na Estrada',
            wide: true
        },
        {
            src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2670&auto=format&fit=crop',
            alt: 'Paisagem incrível',
            label: 'Paisagens Únicas'
        },
        {
            src: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?q=80&w=2670&auto=format&fit=crop',
            alt: 'Balões',
            label: 'Aventuras',
            wide: true
        },
        {
            src: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=2574&auto=format&fit=crop',
            alt: 'Grupo em viagem',
            label: 'Novas Amizades',
            tall: true
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-5 max-w-[1200px]">
                <h2 className="font-playfair text-3xl md:text-4xl text-center text-vinho-escuro mb-4">
                    Nossos Momentos
                </h2>
                <p className="text-center text-gray-600 mb-12 text-lg">
                    Um pouco das experiências que vivemos juntos.
                </p>

                <div className="gallery-grid">
                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className={`gallery-item group ${item.tall ? 'gallery-item-tall' : ''} ${item.wide ? 'gallery-item-wide' : ''}`}
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                className="object-cover"
                            />
                            <div className="gallery-overlay">
                                <span className="text-white font-semibold text-lg">{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
