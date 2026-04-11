const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

/**
 * GET /api/settings
 * Returns site settings (public).
 */
async function getSettings(req, res, next) {
  try {
    let settings = await prisma.settings.findUnique({ where: { id: 1 } });

    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          id: 1,
          heroBadgeText: 'نقدم رعاية صحية مجانية منذ عام 2019',
          heroTitleWhite: 'جمعية العطاء',
          heroTitleGreen: 'الخيرية الطبية',
          heroText: 'نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة لأن الصحة حق للجميع',
          heroStatsJson: '[{"value":"+3","label":"سنوات خدمة","icon":"FaCalendarAlt"},{"value":"+500","label":"مريض مستفيد","icon":"FaUsers"},{"value":"+15","label":"طبيب متخصص","icon":"FaUserMd"}]',
          aboutText:
            'جمعية العطاء الخيرية الطبية هي مؤسسة إنسانية تهدف إلى تقديم خدمات طبية مجانية للمحتاجين، من خلال فريق من الأطباء والممرضين ذوي الخبرة، سعياً لتحسين مستوى الرعاية الصحية في المجتمع.',
          donationBankInfo: '',
          contactEmail: 'alataa.charity.medical@gmail.com',
          contactAddress: 'فلسطين / بيت لحم / بيت فجار',
          contactPhonesJson: '["00970594222077"]',
          contactSocialsJson: '[{"platform":"facebook","url":"https://www.facebook.com/profile.php?id=61583270366906","label":"زيارة صفحتنا على فيسبوك"}]',
          welcomeMessage: 'رسالتنا هي تقديم الرعاية الصحية لكل محتاج بكل حب وإخلاص.',
          showHeroBadge: true


        },
      });
    }

    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/settings
 * Update site settings (admin only).
 * Supports multipart/form-data for logo and about image uploads.
 */
async function updateSettings(req, res, next) {
  try {
    const { 
      heroBadgeText, heroTitleWhite, heroTitleGreen, heroText, 
      heroStatsJson, aboutText, donationBankInfo,
      contactEmail, contactAddress, contactPhonesJson, contactSocialsJson,
      welcomeMessage, showHeroBadge


    } = req.body;
    
    const updateData = {};

    if (heroBadgeText !== undefined) updateData.heroBadgeText = heroBadgeText;
    if (heroTitleWhite !== undefined) updateData.heroTitleWhite = heroTitleWhite;
    if (heroTitleGreen !== undefined) updateData.heroTitleGreen = heroTitleGreen;
    if (heroText !== undefined) updateData.heroText = heroText;
    if (heroStatsJson !== undefined) updateData.heroStatsJson = heroStatsJson;
    if (aboutText !== undefined) updateData.aboutText = aboutText;
    if (donationBankInfo !== undefined) updateData.donationBankInfo = donationBankInfo;
    
    if (contactEmail !== undefined) updateData.contactEmail = contactEmail;
    if (contactAddress !== undefined) updateData.contactAddress = contactAddress;
    if (contactPhonesJson !== undefined) updateData.contactPhonesJson = contactPhonesJson;
    if (contactSocialsJson !== undefined) updateData.contactSocialsJson = contactSocialsJson;
    if (welcomeMessage !== undefined) updateData.welcomeMessage = welcomeMessage;
    if (showHeroBadge !== undefined) updateData.showHeroBadge = showHeroBadge === 'true' || showHeroBadge === true;



    // Handle logo image upload
    if (req.files && req.files.logoImage && req.files.logoImage[0]) {
      updateData.logoImage = req.files.logoImage[0].path;
    }

    // Handle about image upload
    if (req.files && req.files.aboutImage && req.files.aboutImage[0]) {
      updateData.aboutImage = req.files.aboutImage[0].path;
    }

    // Handle donation QR code upload
    if (req.files && req.files.donationQrCode && req.files.donationQrCode[0]) {
      updateData.donationQrCode = req.files.donationQrCode[0].path;
    }

    // Handle removing images
    if (req.body.removeLogo === 'true') {
      updateData.logoImage = null;
    }

    if (req.body.removeAboutImage === 'true') {
      updateData.aboutImage = null;
    }

    if (req.body.removeDonationQrCode === 'true') {
      updateData.donationQrCode = null;
    }

    const settings = await prisma.settings.update({
      where: { id: 1 },
      data: updateData,
    });

    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSettings, updateSettings };
