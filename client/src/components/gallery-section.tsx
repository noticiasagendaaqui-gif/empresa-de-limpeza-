const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Cozinha limpa e organizada",
    title: "Limpeza de Cozinha"
  },
  {
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Banheiro limpo e higienizado",
    title: "Limpeza de Banheiro"
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Escritório limpo e organizado",
    title: "Limpeza Comercial"
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Sala de estar limpa e arrumada",
    title: "Limpeza Residencial"
  },
  {
    src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Limpeza profissional de carpete",
    title: "Limpeza de Tapetes"
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Ambiente pós-obra limpo e finalizado",
    title: "Limpeza Pós-Obra"
  }
];

export default function GallerySection() {
  return (
    <section id="galeria" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Galeria de Trabalhos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja alguns dos nossos trabalhos realizados e a qualidade que entregamos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative group overflow-hidden rounded-xl hover-lift fade-in">
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                data-testid={`gallery-image-${index}`}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-semibold text-center px-4">{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
