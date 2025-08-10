-- AlterTable
ALTER TABLE "public"."Book" ALTER COLUMN "id" DROP DEFAULT;
DROP SEQUENCE "Book_id_seq";

-- AlterTable
ALTER TABLE "public"."Loan" ALTER COLUMN "id" DROP DEFAULT;
DROP SEQUENCE "Loan_id_seq";

-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "id" DROP DEFAULT;
DROP SEQUENCE "User_id_seq";
