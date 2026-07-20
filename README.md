# Laboratorio: Manipulación de elementos web (DOM)

## Descripción
Aplicación web que amplía el registro de estudiantes trabajado en clase mediante manipulación del DOM con JavaScript puro. Permite registrar, listar, buscar, filtrar, editar y eliminar estudiantes, además de visualizar la información en formato JSON (individual y general) usando un modal de Bootstrap.

## Tecnologías utilizadas
- HTML5
- CSS (Bootstrap 5.3.3)
- JavaScript (Vanilla JS / DOM)
- SweetAlert2 (confirmaciones y mensajes de éxito)
- Toastify (notificaciones tipo toast)

## Funcionalidades
- Registro de estudiantes en un arreglo global de objetos.
- Tabla dinámica generada a partir del arreglo, con columna de acciones.
- Modal Bootstrap para ver el JSON individual y el JSON general de todos los estudiantes.
- Edición de estudiantes (carga los datos en el formulario y actualiza el registro).
- Eliminación de estudiantes con confirmación mediante SweetAlert2.
- Buscador por nombre, carrera o semestre.
- Filtro por carrera mediante un select.
- Contador de estudiantes registrados.
- Notificaciones visuales (Toastify) al agregar, editar, eliminar o limpiar.

## Cómo ejecutar la aplicación
1. Clonar o descargar este repositorio.
2. Abrir el archivo `index.html` directamente en el navegador (doble clic), o usar una extensión tipo "Live Server" en VS Code.
3. No requiere instalación de dependencias: Bootstrap, SweetAlert2 y Toastify se cargan desde CDN.

## Autor
Estefany Briones - 4to Semestre - Fundamentos de Sistemas Web
