# PWA Bodega ↔ Ambato

## 1. Apps Script (una sola vez)
1. Reemplaza `Código.gs` por el nuevo (ya incluye `doPost` y la clave `API_TOKEN`).
2. Implementar > Nueva implementación > Aplicación web
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
3. Autoriza los permisos que pida y copia la URL que termina en `/exec`.

## 2. Configurar la PWA
Abre `config.js` y pega la URL en `API_URL`. `API_TOKEN` ya coincide con el de `Código.gs`.

## 3. Publicar (GitHub Pages, gratis)
1. Crea un repositorio en github.com y sube **el contenido** de esta carpeta (index.html, config.js, manifest.json, sw.js e iconos).
2. Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
3. En 1-2 minutos tendrás una dirección `https://TU-USUARIO.github.io/TU-REPO/`.

## 4. Instalar en los celulares
- Android (Chrome): abrir la dirección > botón "📲 Instalar app" (o menú ⋮ > Instalar app).
- iPhone (Safari): Compartir > Añadir a pantalla de inicio.

## 5. APK (opcional, Android)
Entra a pwabuilder.com, pega la dirección de GitHub Pages > Package for stores > Android.

## Actualizar la app
Si cambias archivos, sube el número de `CACHE` en `sw.js` (v1 > v2) para que los celulares tomen la versión nueva.
