# Portal de Validación de Certificados QR (Proyecto 3)

Este proyecto contiene **4 páginas web estáticas** listas para subirse a **Render.com (Static Site)** y mantenerse abiertas **24/7 gratis** (los sitios estáticos en Render no se suspenden por inactividad):

1. `index.html` — **Inicio y Buscador** (búsqueda por Código de Certificado o Cédula de Identidad).
2. `validar.html` — **Validación mediante Código QR** (muestra el QR dinámico, los datos del certificado y el sello de "Certificado Válido" o "Inválido").
3. `admin.html` — **Panel de Administración** (permite editar datos de tu institución, agregar/editar/borrar certificados, generar y descargar QR en SVG, y exportar el archivo `certificados.json`).
4. `instrucciones.html` — **Guía Visual de Despliegue en Render** dentro del mismo sitio web.

---

## Cómo subirlo a Render paso a paso

1. **Edita tus datos:**
   - Puedes abrir `admin.html` en tu navegador, cargar tu institución y participantes, y hacer clic en **Descargar certificados.json**.
   - Reemplaza `data/certificados.json` con el archivo descargado (o edita `data/certificados.json` directamente con el Bloc de notas / VS Code).

2. **Sube la carpeta `Proyecto 3` a GitHub:**
   - Crea un repositorio nuevo en GitHub (por ejemplo `validador-certificados`).
   - Sube los archivos que están dentro de `Proyecto 3` (`index.html`, `validar.html`, `admin.html`, `instrucciones.html`, `render.yaml`, `css/`, `js/`, `data/`).

3. **Crea el servicio en Render:**
   - Entra a [https://dashboard.render.com](https://dashboard.render.com).
   - Presiona **New +** → **Static Site**.
   - Conecta tu repositorio de GitHub.
   - Configura:
     - **Build Command:** *(déjalo vacío)*
     - **Publish Directory:** `.` *(o `Proyecto 3` si subiste la carpeta padre)*
   - Haz clic en **Create Static Site**.

4. **Listo:**
   - En ~1 minuto tendrás un enlace público como `https://validador-certificados.onrender.com`.
   - Para abrir un certificado directamente desde un QR impreso, usa la ruta:
     `https://tu-sitio.onrender.com/validar.html?codigo=CERT001`
