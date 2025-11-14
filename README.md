BooksList – Proyecto Next.js con Consumo de API

Este proyecto es una aplicación básica construida con Next.js 14 y TypeScript, cuyo objetivo es mostrar una lista de libros obtenidos desde una API pública (Gutendex). El componente principal se encarga de consumir la API, manejar estados de carga y error, y mostrar los títulos junto con el primer autor disponible.

Objetivo del proyecto

Consumir un endpoint público usando fetch.

Mostrar los 10 primeros libros devueltos por la API.

Usar TypeScript para tipar la estructura de datos (Book, Author).

Implementar manejo de estados:

loading

error

data

Aplicar una estructura básica limpia usando Next.js y componentes.

Estructura del proyecto
src/
  app/
    global.css
    layout.tsx
    page.tsx
    components/
      BooksList.tsx
  hooks/
    useBooks.ts
  interfaces/
    Book.ts
    Author.ts

API utilizada

Endpoint consumido:

https://gutendex.com/books/?page=1&page_size=10


La API retorna una colección de libros dentro de la propiedad results.
Cada libro contiene, entre otros datos:

id

title

authors[]

Funcionamiento del componente

El componente BooksList realiza lo siguiente:

Llama al hook personalizado useBooks.

El hook ejecuta la petición a la API.

Retorna:

books: listado de libros obtenidos.

loading: indica si la data está cargando.

error: mensaje en caso de error.

El componente muestra:

Un mensaje de carga mientras se obtiene la información.

Un mensaje de error si ocurre un problema.

Una lista de libros con su título y el primer autor disponible cuando la carga es exitosa.

Cómo ejecutar el proyecto

Clonar el repositorio:

git clone <URL-del-repositorio>


Ingresar al directorio del proyecto:

cd nxt-pract


Instalar las dependencias:

npm install


Ejecutar en modo desarrollo:

npm run dev


Abrir en el navegador:

http://localhost:3000

Deploy en Vercel

Para desplegar el proyecto:

Subir el repositorio a GitHub.

Ingresar a: https://vercel.com

Importar el repositorio desde GitHub.

Vercel detectará automáticamente que es un proyecto Next.js.

Hacer clic en Deploy.

Notas adicionales

Este proyecto está orientado a prácticas básicas de consumo de API y uso de TypeScript.

No incluye estilos avanzados para mantener el enfoque en la lógica y organización del código.

Autor

Dilan Lionel Gutiérrez