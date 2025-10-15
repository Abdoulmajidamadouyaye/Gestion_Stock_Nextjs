import prismaClient from "@/lib/prisma";

async function main() {
  // Add seed data here
  console.log('Seeding not implemented');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prismaClient.$disconnect();
  });
