import { PrismaClient } from '@prisma/client';
import users from './mocks/users.json' with { type: 'json' };
import loans from './mocks/loans.json' with { type: 'json' };
import books from './mocks/books.json' with { type: 'json' };
const prisma = new PrismaClient();
function returnDateInMilliseconds(days) {
    return Date.now() + days * 24 * 60 * 60 * 1000;
}
async function main() {
    try {
        await prisma.$transaction([
            prisma.user.createMany({ data: users }),
            prisma.book.createMany({ data: books }),
            prisma.loan.createMany({ data: loans }),
        ]);
        const [loginUser, favBook] = await prisma.$transaction([
            prisma.user.findFirst(),
            prisma.book.findFirst({
                where: { author: { startsWith: 'David' } },
            }),
        ]);
        if (!loginUser || !favBook)
            throw new Error('No se encontró los recursos');
        const actualLoan = await prisma.$transaction(async (tx) => {
            const loan = await tx.loan.create({
                data: {
                    userId: loginUser.id,
                    bookId: favBook.id,
                    loanDate: new Date(),
                    returnDate: new Date(returnDateInMilliseconds(7)),
                },
            });
            // es necesario actualizar el estado del disponibilidad
            await tx.book.update({
                where: { id: favBook.id },
                data: { isAvailable: false },
            });
            return loan;
        });
        const [availableBooks, allLoanForUser] = await prisma.$transaction([
            prisma.book.findMany({
                where: { isAvailable: true },
            }),
            prisma.loan.findMany({
                where: { userId: loginUser.id },
            }),
        ]);
        console.log('Usuario encontrado para login:', loginUser);
        console.log('Libro favorito encontrado:', favBook);
        console.log('Nuevo préstamo creado:', actualLoan);
        console.log('Libros disponibles:', availableBooks);
        console.log(`Historial de préstamos para el usuario ${loginUser.name}:`, allLoanForUser);
    }
    catch (error) {
        console.error('Error durante la ejecución:', error);
    }
    finally {
        // Esto se ejecuta sí o sí, haya error o no
        // Nota: es importante el orden de borrado
        await prisma.$transaction([
            prisma.loan.deleteMany(),
            prisma.book.deleteMany(),
            prisma.user.deleteMany(),
        ]);
        await prisma.$disconnect();
        console.log('Base de datos limpiada y conexión desconectada');
    }
}
main();
//# sourceMappingURL=index.js.map