-- AlterTable
CREATE SEQUENCE "public".book_id_seq;
ALTER TABLE "public"."Book" ALTER COLUMN "id" SET DEFAULT nextval('"public".book_id_seq');
ALTER SEQUENCE "public".book_id_seq OWNED BY "public"."Book"."id";

-- AlterTable
CREATE SEQUENCE "public".loan_id_seq;
ALTER TABLE "public"."Loan" ALTER COLUMN "id" SET DEFAULT nextval('"public".loan_id_seq');
ALTER SEQUENCE "public".loan_id_seq OWNED BY "public"."Loan"."id";

-- AlterTable
CREATE SEQUENCE "public".user_id_seq;
ALTER TABLE "public"."User" ALTER COLUMN "id" SET DEFAULT nextval('"public".user_id_seq');
ALTER SEQUENCE "public".user_id_seq OWNED BY "public"."User"."id";
