# 🏛️ Sistema de Comunicaciones Interno INCES

Sistema integral de comunicaciones internas desarrollado para el **Instituto Nacional de Capacitación y Educación Socialista (INCES)**, que permite la gestión de usuarios, publicación de noticias, envío de documentos oficiales (memorandum, amonestaciones, informes) en formato PDF, interacción social mediante likes y comentarios, y reportes de actividad.

---

## 📋 Tabla de Contenidos

- [Características Principales](#-características-principales)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Credenciales de Acceso](#-credenciales-de-acceso)
- [Endpoints API](#-endpoints-api)
- [Solución de Problemas](#-solución-de-problemas)
- [Licencia](#-licencia)
- [Equipo de Desarrollo](#-equipo-de-desarrollo)

---

## ✨ Características Principales

### 🔐 Autenticación y Seguridad

- Login seguro con **JWT** (JSON Web Tokens)
- Roles de usuario: **Administrador** y **Usuario estándar**
- Protección de rutas según rol
- Registro de inicios de sesión (fecha, hora, IP, navegador)

### 👥 Gestión de Usuarios

- CRUD completo de usuarios (solo administrador)
- Modales interactivos para crear/editar usuarios
- Usuarios predefinidos para pruebas

### 📰 Feed de Noticias

- Publicación de noticias con título y contenido
- Subida de imágenes (JPG, PNG, GIF, WEBP - hasta 5MB)
- **❤️ Likes** - Sistema de likes por usuario
- **💬 Comentarios** - Sección expandible para comentar
- **🔔 Notificaciones** - Alertas cuando alguien interactúa con tus publicaciones
- Eliminación de publicaciones (admin) y comentarios (admin/autor)

### 📄 Documentos Oficiales

- Generación de PDF con **PDFKit**
- Tipos de documentos: Memorandum, Amonestaciones, Informes
- Envío de documentos a usuarios específicos (solo admin)
- Descarga directa de PDF
- Marcado de documentos como "leído"

### 🖥️ Panel de Administración

- Gestión completa de usuarios (CRUD con modales)
- Envío de documentos con selección de destinatario
- Subida de logo institucional
- Reportes de actividad

### 📊 Reportes y Monitoreo

- Reporte de inicios de sesión con:
  - Usuario y email
  - Fecha y hora exacta
  - Dirección IP
  - Navegador utilizado
- Descarga de reportes en PDF

### 🎨 Diseño y UX

- Colores institucionales: Azul claro (#4A90E2) y Blanco hueso (#F5F5F0)
- **Diseño responsive** adaptable a móviles, tablets y escritorio
- **Cintillo superior** con logo del INCES que se oculta automáticamente al hacer scroll
- Fecha actual y bandera de Venezuela 🇻🇪
- Alertas y confirmaciones con **SweetAlert2**
- Licencia Creative Commons BY-NC-SA 4.0 visible

---

## 🛠️ Tecnologías Utilizadas

### Backend

| Tecnología    | Versión | Propósito                |
| :------------ | :-----: | :----------------------- |
| Node.js       |  18.x   | Entorno de ejecución     |
| Express       | 4.18.2  | Framework web            |
| MongoDB Atlas |  7.5.0  | Base de datos en la nube |
| Mongoose      |  7.5.0  | ODM para MongoDB         |
| JWT           |  9.0.2  | Autenticación            |
| bcryptjs      |  2.4.3  | Cifrado de contraseñas   |
| PDFKit        | 0.14.0  | Generación de PDFs       |
| Multer        |  1.4.5  | Subida de archivos       |
| CORS          |  2.8.5  | Seguridad entre dominios |

### Frontend

| Tecnología       | Versión | Propósito              |
| :--------------- | :-----: | :--------------------- |
| React            | 18.2.0  | Biblioteca de UI       |
| React Router DOM | 6.15.0  | Enrutamiento           |
| Axios            |  1.5.0  | Peticiones HTTP        |
| SweetAlert2      |    -    | Alertas personalizadas |
| date-fns         | 2.30.0  | Formateo de fechas     |
| React Icons      | 4.11.0  | Íconos SVG             |

---

## 📁 Estructura del Proyecto
