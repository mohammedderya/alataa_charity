const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin@123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@alataa.org' },
    update: {},
    create: {
      email: 'admin@alataa.org',
      password: hashedPassword,
      role: 'admin',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create default settings
  const settings = await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      heroText: 'نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة',
      aboutText:
        'جمعية العطاء الخيرية الطبية هي مؤسسة إنسانية تهدف إلى تقديم خدمات طبية مجانية للمحتاجين، من خلال فريق من الأطباء والممرضين ذوي الخبرة، سعياً لتحسين مستوى الرعاية الصحية في المجتمع.',
    },
  });
  console.log('✅ Settings created');

  // Seed partners (بطاقة العطاء الصحية)
  const partners = [
    {
      title: 'الطوارئ',
      description: 'عيادة جمعية العطاء الخيرية الطبية',
      discount: 'بسعر رمزي',
      contact: null,
    },
    {
      title: 'عيادة العظام',
      description: 'د. محمد نعيم ثوابته',
      discount: '30%',
      contact: null,
    },
    {
      title: 'المختبرات والتصوير',
      description: 'مركز بيت فجار الطبي',
      discount: 'المختبر 20% / الأشعة 12.5%',
      contact: null,
    },
    {
      title: 'الصيدليات',
      description: 'صيدلية فادي / د. فادي ديرية',
      discount: '15%',
      contact: null,
    },
    {
      title: 'أخصائي قلب الأطفال',
      description: 'د. نائل اللحام / د. هشام دويك',
      discount: '50%',
      contact: null,
    },
    {
      title: 'العلاج الطبيعي',
      description: 'الأخصائي محمود طقاطقة',
      discount: '20%',
      contact: '0592297649',
    },
    {
      title: 'الإقامة بالمستشفيات',
      description: 'جارٍ التنسيق',
      discount: 'قريباً',
      contact: null,
    },
  ];

  for (const partner of partners) {
    await prisma.partner.create({ data: partner });
  }
  console.log('✅ Partners seeded:', partners.length);

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
