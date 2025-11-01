# 🚀 Bio Profile - React + Vite

## ✨ Características

- ⚡ **Vite + React** - Desarrollo ultra rápido con Hot Module Replacement
- 🎨 **Diseño moderno** - Fuente Inter, animaciones suaves, glassmorphism
- 🎵 **Spotify Rich Presence** - Muestra lo que estás escuchando
- 🔗 **Enlaces directos** - Click en cualquier red social te lleva directo
- 📱 **Responsive** - Se adapta a todos los dispositivos
- 🎯 **Todo visible** - No necesitas hacer click, todo se muestra de una vez

## 🎯 Lo que pediste

✅ Usa Vite y React  
✅ Al hacer click te manda directo a cada red social  
✅ Sin textos de "tu_perfil" - solo nombres reales  
✅ Todo visible desde el inicio (no necesitas hacer click en el perfil)  
✅ Mejores fuentes (Inter - la misma que usa Discord)  
✅ Todo centrado y con mejor diseño  
✅ Frames modernos con bordes suaves  

## 🚀 Cómo usar

### 1. Instalar dependencias (solo la primera vez)
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```

Se abrirá en: http://localhost:5173

### 3. Personalizar tu perfil

Edita el archivo `src/App.jsx` en la sección `config`:

```javascript
const config = {
  profile: {
    name: 'PR2',                    // Tu nombre
    username: 'kzrhsiiiiii',        // Tu usuario
    pronouns: 'She/Her',            // Tus pronombres
    bio: 'heavenly | 🖤',           // Tu bio
    visitors: '9,093'               // Contador de visitas
  },
  spotify: {
    enabled: true,                  // true = muestra Spotify
    song: 'cobain',                 // Canción actual
    time: '0:07 / 1:42',           // Tiempo
    albumArt: '🎵'                  // Emoji o URL de imagen
  },
  socials: [
    {
      name: 'Spotify',
      username: 'tu_usuario_spotify',
      url: 'https://open.spotify.com/user/TU_ID'  // ← Cambia esto
    },
    // ... más redes
  ]
}
```

### 4. Cambiar tus enlaces

**Spotify:**
```javascript
url: 'https://open.spotify.com/user/TU_USUARIO_ID'
```

**TikTok:**
```javascript
url: 'https://www.tiktok.com/@tuusuario'
```

**YouTube:**
```javascript
url: 'https://www.youtube.com/@tucanal'
```

**Roblox:**
```javascript
url: 'https://www.roblox.com/users/123456/profile'
```

## 🎨 Personalización avanzada

### Cambiar colores

En `src/App.css`, busca y modifica:

```css
/* Color del fondo */
body {
  background: #0a0a0a;  /* Negro oscuro */
}

/* Color del avatar */
.avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Color de Spotify */
.spotify-card {
  background: rgba(30, 215, 96, 0.08);
  border: 1px solid rgba(30, 215, 96, 0.2);
}
```

### Cambiar fuente

En `src/App.css`, línea 1:

```css
@import url('https://fonts.googleapis.com/css2?family=TU_FUENTE&display=swap');
```

Luego cambia:
```css
font-family: 'TU_FUENTE', sans-serif;
```

### Agregar más redes sociales

En `src/App.jsx`, agrega al array `socials`:

```javascript
{
  name: 'Instagram',
  username: '@tuusuario',
  url: 'https://instagram.com/tuusuario',
  icon: (
    <svg viewBox="0 0 24 24" fill="#E4405F">
      {/* SVG path aquí */}
    </svg>
  )
}
```

## 📦 Compilar para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 🌐 Desplegar

### Netlify (Recomendado)
1. Sube tu proyecto a GitHub
2. Conecta con Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel
1. `npm install -g vercel`
2. `vercel`
3. Sigue las instrucciones

### GitHub Pages
1. `npm run build`
2. Sube la carpeta `dist/` a GitHub Pages

## 🎯 Estructura del proyecto

```
bio-profile/
├── src/
│   ├── App.jsx          ← Componente principal (EDITA AQUÍ)
│   ├── App.css          ← Estilos principales
│   ├── index.css        ← Estilos globales
│   └── main.jsx         ← Punto de entrada
├── public/              ← Archivos estáticos
├── index.html           ← HTML base
├── package.json         ← Dependencias
└── vite.config.js       ← Configuración de Vite
```

## 💡 Tips

1. **Hot Reload**: Los cambios se ven automáticamente sin recargar
2. **Iconos**: Usa SVG para mejor calidad
3. **Imágenes**: Coloca en `public/` y usa `/imagen.jpg`
4. **Spotify**: Actualiza manualmente cuando cambies de canción

## 🐛 Solución de problemas

**El servidor no inicia:**
```bash
npm install
npm run dev
```

**Los cambios no se ven:**
- Guarda el archivo (Ctrl+S)
- Verifica que el servidor esté corriendo
- Recarga la página (Ctrl+R)

**Error de dependencias:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Comandos útiles

```bash
npm run dev      # Iniciar desarrollo
npm run build    # Compilar para producción
npm run preview  # Vista previa de producción
npm run lint     # Verificar código
```

## 🎉 ¡Listo!

Tu web está corriendo en: **http://localhost:5173**

- Edita `src/App.jsx` para personalizar
- Los cambios se ven automáticamente
- Haz click en cualquier red social para ir directo

---

**Hecho con React + Vite** ⚡
