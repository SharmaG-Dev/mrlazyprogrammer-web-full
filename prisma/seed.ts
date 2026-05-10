import { PrismaClient, Permission } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding roles and permissions...");

  const allPermissions = Object.values(Permission);

  const superAdminRole = await prisma.role.upsert({
    where: { name: "SUPER_ADMIN" },
    update: {
      permissions: {
        set: allPermissions,
      },
    },
    create: {
      name: "SUPER_ADMIN",
      description: "Super Admin with full access to all system features",
      permissions: {
        set: allPermissions,
      },
    },
  });

  console.log("✅ Seed successful: SUPER_ADMIN role created/updated.");
  console.log(`Role: ${superAdminRole.name}`);
  console.log(`Permissions assigned: ${superAdminRole.permissions.join(", ")}`);

  console.log("\nSeeding super admin user...");
  const adminUser = await prisma.user.upsert({
    where: { email: "abhisheksharma84457@gmail.com" },
    update: {
      roleId: superAdminRole.id,
    },
    create: {
      email: "abhisheksharma84457@gmail.com",
      name: "Abhishek Sharma",
      roleId: superAdminRole.id,
    },
  });

  console.log("✅ Seed successful: Super Admin user created/updated.");
  console.log(`User: ${adminUser.email}`);
}

main()
  .catch((e) => {
    console.error(" Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
