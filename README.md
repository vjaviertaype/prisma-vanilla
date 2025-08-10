# Sistema de Gestión de Biblioteca 📚

## 🎯 Ejercicio Práctico

Crear un sistema de gestión de biblioteca con las siguientes entidades y relaciones:

- **Libro (Book):** id, título, autor, publicado, disponible
- **Usuario (User):** id, nombre, email
- **Préstamo (Loan):** id, user, book, fechaPrestamo, fechaDevolucion

### Relaciones

- Un User puede tener muchos Loan
- Un Book puede tener muchos Loan

### Funcionalidades usando Prisma Client

- Registrar un nuevo préstamo
- Consultar libros disponibles
- Mostrar historial de préstamos por usuario

---

## Cómo iniciar el proyecto

### Requisitos

- [Docker](https://www.docker.com/) instalado y corriendo
- [pnpm](https://pnpm.io/) o npm para manejar dependencias y scripts
- Node.js (versión recomendada >= 18)

---

### Paso 1: Levantar la base de datos con Docker

Para iniciar la base de datos estando ubicado en la carpeta raíz:

```bash
docker-compose up -d
```

---

### Paso 2: Instalar dependencias

```bash
pnpm install
```

---

### Paso 3: Ejecutar el script de sincronización y construcción

Se definió un script en `package.json` llamado `"start:all"` que hará lo siguiente:

- Ejecutar las migraciones o sincronizar el esquema con la base de datos
- Compilar el proyecto TypeScript
- Ejecutar el proyecto

Para ejecutar todo con un solo comando:

```bash
pnpm run start:all
```

---

## Scripts disponibles en `package.json`

```json
{
  "scripts": {
    "prisma:migrate": "prisma migrate dev --name init",
    "build": "tsc",
    "start": "node dist/index.js",
    "start:all": "pnpm prisma:migrate && pnpm build && pnpm start"
  }
}
```

---

## Notas

- El comando `prisma:migrate` sincroniza el esquema Prisma con la base de datos (crea tablas y relaciones).
- El proyecto está escrito en TypeScript y se transpila a JavaScript en la carpeta `dist`.
- El archivo principal para correr el backend es `dist/index.js`.

---

Si querés agregar datos de prueba o poblar la base, asegurate de correr los scripts correspondientes antes de iniciar el proyecto.

---

## Datos de prueba y mocks

En la carpeta [`mocks/`](./mocks) encontrarás archivos JSON con datos de ejemplo para usuarios, libros y préstamos. Estos archivos son usados para poblar la base de datos automáticamente durante la inicialización.

### Personalización

- Podés editar los archivos JSON para agregar, modificar o eliminar datos según tus necesidades.
- **Importante:** Mantener la estructura y tipos de datos, por ejemplo:
  - `users.json` debe contener objetos con las propiedades:
    - `id` (número entero, único)
    - `name` (string)
    - `email` (string con formato válido)

  - `books.json` debe respetar propiedades como:
    - `id` (número entero, único)
    - `author` (string)
    - `title` (string)
    - `publish` (fecha en formato ISO 8601, ej: `"2022-04-01T00:00:00.000Z"`)
    - `isAvailable` (booleano)

  - `loans.json` debe mantener:
    - `id` (número entero, único)
    - `userId` (entero, que exista en `users.json`)
    - `bookId` (entero, que exista en `books.json`)
    - `loanDate` y `returnDate` (fechas en ISO 8601)

### Consejos

- Para evitar errores, mantené los IDs únicos y relacionados correctamente entre archivos (por ejemplo, que el `userId` de un préstamo exista en el archivo de usuarios).
- Usá formato ISO para las fechas para asegurar compatibilidad con Prisma y JavaScript.
