## Landing page (template original)

Este projeto é uma landing page **original**, responsiva (mobile-first) e leve (HTML/CSS/JS puro), pronta para você adaptar com:

- seus textos
- suas imagens (com licença/autorais ok)
- seu vídeo do YouTube (ID do vídeo)
- links do checkout e WhatsApp

### Como visualizar localmente

Opção A (mais simples): abrir o `index.html` no navegador.

Opção B (recomendado, para simular “site”): rodar um servidor local.

Com Node (você já tem):

```bash
npx --yes serve .
```

Ele vai mostrar um endereço do tipo `http://localhost:3000`. Abra esse link.

Se você tiver Python instalado:

```bash
python -m http.server 5173
```

Depois abra `http://localhost:5173`.

### Onde trocar as coisas

- **Vídeo do YouTube**: em `index.html`, troque `VIDEO_ID_AQUI` no `src="https://www.youtube.com/embed/..."`.
- **Checkout e WhatsApp**: em `script.js`, ajuste `CONFIG.checkoutUrl`, `CONFIG.whatsappPhoneE164` e `CONFIG.whatsappMessage`.
- **Cores e layout**: em `styles.css`, procure por `:root` (variáveis de tema).

### Publicar

Você pode publicar como site estático em:

- Netlify (arrastar e soltar a pasta)
- Vercel (projeto estático)
- GitHub Pages

