# 🍊 Juver Intranet

Intranet corporativa de Juver — "Cada día exprimimos lo mejor de nosotros".

## Estructura del proyecto

```
juver-intranet/
├── index.html              ← Portada / Login
├── pages/
│   ├── inicio.html         ← Dashboard principal
│   ├── noticias.html       ← Noticias (con publicación)
│   ├── vosotros.html       ← Directorio de equipo
│   ├── recursos.html       ← Recursos corporativos
│   ├── buzon.html          ← Buzón de mensajes
│   ├── buscar.html         ← Buscador
│   ├── tareas.html         ← Gestión de tareas
│   ├── calendario.html     ← Calendario laboral
│   ├── chat.html           ← Chat interno
│   ├── manual.html         ← Manual del empleado
│   ├── plantillas.html     ← Plantillas
│   ├── documentos.html     ← Documentos
│   ├── presentacion.html   ← Presentaciones
│   ├── hoja-calculo.html   ← Hoja de cálculo
│   ├── archivos.html       ← Archivos
│   └── perfil.html         ← Perfil de usuario
├── assets/
│   ├── css/styles.css      ← Estilos globales
│   └── js/main.js          ← JavaScript compartido
├── vercel.json             ← Configuración Vercel
└── README.md
```

## Vista previa local

Abre `index.html` directamente en el navegador, o usa Live Server en VS Code.

```
# Con Python (alternativa):
python3 -m http.server 3000
# Luego abre: http://localhost:3000
```

**Login demo:** cualquier usuario + contraseña no vacíos.

## Desplegar en Vercel

1. Sube el proyecto a GitHub (nuevo repositorio)
2. Ve a [vercel.com](https://vercel.com) → **New Project** → **Import from GitHub**
3. Framework Preset: **Other**
4. Root Directory: `./`
5. Click **Deploy** ✅

## Comandos GitHub

```bash
git init
git add .
git commit -m "🍊 Juver Intranet - Initial commit"
git remote add origin https://github.com/TU_USUARIO/juver-intranet.git
git push -u origin main
```

## Colores corporativos

| Uso | Color |
|-----|-------|
| Principal | `#2B8A8A` |
| Oscuro | `#1a5f5f` |
| Claro | `#e0f2f2` |
| Acento | `#F5A623` |
| Sidebar | `#1a5f5f` |

## Personalización

- **Noticias:** Desde la propia página de Noticias, botón "Nueva noticia"
- **Equipo:** Edita el array `team` en `vosotros.html`
- **Eventos:** Edita las tarjetas de eventos en `inicio.html` y `calendario.html`
- **Logo:** SVG inline, modificable en cada `<aside class="sidebar">`
