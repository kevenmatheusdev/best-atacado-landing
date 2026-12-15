# Assets da abertura — referência de 9 de dezembro de 2026

Referência fornecida pelo usuário: `Paixão pelo Futebol, Grandes Negócios.png`.

A abertura é implementada em HTML/CSS, com título e textos selecionáveis, navegação nativa, botão de WhatsApp e vídeo integrado à primeira seção. A referência completa não é usada como página nem como fundo da página. Somente os retratos da faixa social são recortes visuais via CSS da referência fornecida.

Os arquivos abaixo foram preparados com a ferramenta integrada **ImageGen**, a partir da referência, e copiados para o projeto. O galpão é uma ilustração derivada da referência, não uma fotografia documental de instalações verificadas.

- Fundo decorativo: `public/images/revendedores-fundo.png`
- Pôster ilustrativo do vídeo: `public/images/revendedores-galpao.png`
- Referência para os quatro retratos: `public/images/referencia-revendedores.png`

## Prompt do fundo

Edit target: attached landing page reference. Create ONLY the clean decorative BACKGROUND asset for implementing this website with real HTML typography. Keep the exact 1672:941 landscape composition, photorealistic black textured sports fabric sweeping from top-left down left edge and draped lower-right corner, luminous saturated orange fabric folds and diagonal orange accents along left lower edge and upper-right edge, dark almost black clean central area, subtle orange glow. Preserve the small orange crown embroidered on fabric in bottom-right corner. Remove completely ALL typography, ALL navigation, entire top announcement banner and header (fill dark), ALL logos except small bottom-right crown embroidery, entire video player including warehouse image/frame/buttons/caption, all people/avatar photos, all CTA buttons, all foreground text, all mouse and arrow symbols. Reconstruct underlying nearly black background where UI was. Keep a subtle LARGE angular crown outline behind where the video was at upper center-right, like reference. Absolutely NO text, no letters, no UI elements, no buttons, no portrait photos, no warehouse photo. Intended output: clean website background texture, NOT a mockup. High fidelity texture and lighting, leave central left and center right mostly empty black for HTML content. Wide landscape output.

## Prompt do pôster

Extract and reconstruct ONLY the warehouse photograph shown inside the video panel in this reference, as a clean rectangular 16:10 landscape website video poster asset. Keep industrial warehouse aisle, tall racks full of cardboard boxes on both sides, ceiling dark beams, black back-wall sign showing orange crown icon above white BEST and orange ATACADO, same perspective and lighting. Flat straight rectangular edges, NO perspective-skewed frame, NO orange border, NO glowing outer UI. Remove all video controls, all play symbols, all captions, all other webpage elements. Do not include any people or extra slogans. Output only warehouse photo with the BEST ATACADO sign. The sign should be large, centered in the upper half like the reference. Preserve photographic details and subdued warm orange accent lighting.

## Vídeo

O vídeo de apresentação em `public/videos/best-atacado.mp4` é uma cópia em Full HD (H.264 e AAC) do arquivo `BEST ATACADO.mp4`. O vídeo começa automaticamente sem som e se repete dentro da moldura. Os controles permitem pausar, ativar o áudio e assistir em tela cheia. Os caminhos do vídeo e da capa ficam em `site.video.src` e `site.video.poster`.
