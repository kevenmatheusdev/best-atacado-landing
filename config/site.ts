export const site = {
  name: "Best Atacado",
  tagline: "Fornecedor de Camisas de Time Tailandesas 1.1 no Atacado",
  description:
    "Fornecedor de camisas de time tailandesas 1.1 no atacado com pronta entrega no Brasil. Condições especiais para lojistas e revendedores.",
  url: "https://grupobestatacado.com.br",

  // Conversão — link centralizado do grupo oficial
  whatsappGroup: "https://chat.whatsapp.com/FPtC5PfvUaU6lffTq1fS9S",
  instagram: "https://instagram.com/bestatacado",
  instagramHandle: "@bestatacado",

  // Diferenciais reais confirmados no site oficial
  highlights: [
    "Preço de atacado real",
    "Pronta entrega no Brasil",
    "A partir de 3 peças variadas",
  ],
  minOrder: "Pedido mínimo: 3 peças variadas",

  // Rastreamento — preencha com os IDs reais antes de subir tráfego pago
  tracking: {
    metaPixelId: "",
    ga4Id: "",
  },

  video: {
    src: "/videos/best-atacado.mp4",
    poster: "/images/revendedores-galpao.png",
  },

  // Ao cadastrar os vídeos, eles substituem os prints no carrossel.
  testimonialVideos: [] as { src: string; title: string; poster?: string }[],

  images: {
    logo: "/images/img-gqwB6k2.png",
    heroMain: "/images/img-UwLUZRj.png",
    heroSecondary: "/images/img-YmZJIHl.png",
    aboutA: "/images/img-F1ub6B4.jpeg",
    aboutB: "/images/img-1UCzGRE.jpeg",
    aboutC: "/images/img-DYqv6bq.jpeg",
    detailA: "/images/img-oD3MwML.jpeg",
    detailB: "/images/img-vH6pWQ2.jpeg",
    detailC: "/images/img-UCQnH0D.jpeg",
    detailD: "/images/img-Tv56bSj.jpeg",
    gridA: "/images/img-OyRye3l.jpeg",
    gridB: "/images/img-wJwOO5w.jpeg",
    gridC: "/images/img-zpghypI.jpeg",
  },
} as const;

export function waLink(utm?: string) {
  return utm
    ? `${site.whatsappGroup}?utm_source=${utm}`
    : site.whatsappGroup;
}
