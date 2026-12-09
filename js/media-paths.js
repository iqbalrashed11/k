// Clean clinical media configuration — no furniture assets
const clinicalIcon = (emoji) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#f3faf8"/><text x="32" y="43" text-anchor="middle" font-size="34">${emoji}</text></svg>`)}`;
const clinicalIcons = {
  laser: clinicalIcon('✨'), microneedling: clinicalIcon('💉'), facial: clinicalIcon('🧴'),
  hijama: clinicalIcon('🩺'), consultation: clinicalIcon('👩‍⚕️'), skin: clinicalIcon('🔬'),
  shield: clinicalIcon('🛡️'), support: clinicalIcon('💬')
};
const SITE_MEDIA = {
  siteVersion: 4,
  logoSvg: clinicalIcon('🩺'),
  banners: [],
  categories: { all: clinicalIcons.consultation, laser: clinicalIcons.laser, hijama: clinicalIcons.hijama, facial: clinicalIcons.facial, skinglow: clinicalIcons.skin, scar: clinicalIcons.microneedling, consult: clinicalIcons.consultation },
  servicePhotos: {},
  serviceIcons: {1:clinicalIcons.laser,2:clinicalIcons.facial,3:clinicalIcons.laser,4:clinicalIcons.microneedling,5:clinicalIcons.microneedling,6:clinicalIcons.skin,7:clinicalIcons.laser,8:clinicalIcons.microneedling,9:clinicalIcons.laser,10:clinicalIcons.skin,11:clinicalIcons.microneedling,12:clinicalIcons.hijama,13:clinicalIcons.consultation},
  icons: { craft:clinicalIcons.consultation, laser:clinicalIcons.laser, custom:clinicalIcons.laser, finish:clinicalIcons.shield, hijama:clinicalIcons.hijama, support:clinicalIcons.support }
};
