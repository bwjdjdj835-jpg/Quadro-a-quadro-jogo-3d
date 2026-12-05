# Família Carmesin

Web app da equipe de agentes internos da Carmesin: o Ônix no topo e os agentes organizados em times, cada um com avatar, nome, subtítulo e função. Toque em um agente para abrir a ficha dele (o link `#agente-<id>` pode ser compartilhado).

## Como editar

- **Nomes, funções e times:** `agents.js`
- **Avatares:** pasta `avatars/` (WebP 640×640 com fundo transparente)
- **Visual:** `styles.css`

Site estático, sem build. Para rodar localmente:

```
npx serve .
```

## Publicação

Publicado na Vercel como site estático (sem framework, sem comando de build).
