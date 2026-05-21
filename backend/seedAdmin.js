import prisma from './db/pool.js';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

async function main() {
  const email = 'admin@myblog.com';
  const username = 'admin';
  const rawPassword = 'hello12345'; // Your chosen password

  console.log('Seeding admin user and forcing password reset...');

  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    // 💡 FIXED: This tells Prisma to update the password if the user already exists!
    update: {
      password: hashedPassword,
      username: username,
      role: 'ADMIN'
    },
    create: {
      email,
      username,
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log(`\n==============================================`);
  console.log(`✅ FORCE RESET SUCCESS: Admin password is live!`);
  console.log(`👤 Username: ${admin.username}`);
  console.log(`🔑 Password: ${rawPassword}`);
  console.log(`==============================================\n`);
}

main()
  .catch((e) => console.error('❌ Error:', e))
  .finally(async () => await prisma.$disconnect());