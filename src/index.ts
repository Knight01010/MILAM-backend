import type { Core } from '@strapi/strapi';

const SEED_PRODUCTS = [
  { name: 'MAILEX 6013', designation: 'E6013', family: 'smaw', subcategory: 'Mild Steel', awsClass: 'AWS A5.1', isClass: 'IS 814', sizes: '2.0, 2.5, 3.15, 4.0, 5.0 mm', description: 'General-purpose rutile-coated electrode for all-position welding of mild steel. Smooth arc, easy slag removal, good bead appearance.', featured: true, sortOrder: 1 },
  { name: 'MAILEX 7018', designation: 'E7018', family: 'smaw', subcategory: 'Mild Steel', awsClass: 'AWS A5.1', isClass: 'IS 814', sizes: '2.5, 3.15, 4.0, 5.0 mm', description: 'Low-hydrogen basic-coated electrode for critical structural welding. Excellent mechanical properties and X-ray quality welds.', featured: true, sortOrder: 2 },
  { name: 'MAILEX 6010', designation: 'E6010', family: 'smaw', subcategory: 'Mild Steel', awsClass: 'AWS A5.1', isClass: 'IS 814', sizes: '2.5, 3.15, 4.0, 5.0 mm', description: 'High-cellulose sodium electrode for pipeline and structural root-pass welding. Deep penetration and forceful arc.', sortOrder: 3 },
  { name: 'MAILOY 8018-B2', designation: 'E8018-B2', family: 'smaw', subcategory: 'Low Alloy', awsClass: 'AWS A5.5', sizes: '2.5, 3.15, 4.0 mm', description: 'Chrome-moly electrode for welding 1.25Cr-0.5Mo steels in power plant and petrochemical service.', sortOrder: 10 },
  { name: 'MAILOY 9018-G', designation: 'E9018-G', family: 'smaw', subcategory: 'Low Alloy', awsClass: 'AWS A5.5', sizes: '3.15, 4.0 mm', description: 'Nickel-bearing low-alloy electrode for high-strength low-temperature applications.', sortOrder: 11 },
  { name: 'MAILOX 308L-16', designation: 'E308L-16', family: 'smaw', subcategory: 'Stainless', awsClass: 'AWS A5.4', sizes: '2.5, 3.15, 4.0 mm', description: 'Austenitic stainless steel electrode for welding 304L and similar grades. Low carbon for corrosion resistance.', featured: true, sortOrder: 20 },
  { name: 'MAILOX 309L-16', designation: 'E309L-16', family: 'smaw', subcategory: 'Stainless', awsClass: 'AWS A5.4', sizes: '2.5, 3.15, 4.0 mm', description: 'Austenitic stainless electrode for dissimilar joints between carbon steel and stainless steel.', sortOrder: 21 },
  { name: 'MAILOX 316L-16', designation: 'E316L-16', family: 'smaw', subcategory: 'Stainless', awsClass: 'AWS A5.4', sizes: '2.5, 3.15, 4.0 mm', description: 'Molybdenum-bearing stainless electrode for improved resistance to pitting and crevice corrosion.', sortOrder: 22 },
  { name: 'MAILHARD-RIII', designation: 'DIN 8555 E10-UM-60-GRZ', family: 'smaw', subcategory: 'Hardfacing', awsClass: 'AWS A5.13', sizes: '3.15, 4.0, 5.0 mm', description: 'Complex chromium-carbide hardfacing electrode for severe abrasion. Three-layer deposits reach 58-62 HRC.', featured: true, sortOrder: 30 },
  { name: 'MAILHARD-CrC', designation: 'DIN 8555 E10-UM-65-GZ', family: 'smaw', subcategory: 'Hardfacing', awsClass: 'AWS A5.13', sizes: '3.15, 4.0, 5.0 mm', description: 'Chromium carbide hardfacing electrode for extreme abrasion in mining, cement, and sugar-mill applications.', sortOrder: 31 },
  { name: 'MAILFCAW 71T-1', designation: 'E71T-1C/1M', family: 'fcaw', subcategory: 'FCAW Wires', awsClass: 'AWS A5.20', sizes: '1.2, 1.6 mm', description: 'All-position flux-cored wire for high-deposition semi-automatic and robotic welding of carbon steel.', featured: true, sortOrder: 40 },
  { name: 'MAILFCAW 81T1-Ni2', designation: 'E81T1-Ni2', family: 'fcaw', subcategory: 'FCAW Wires', awsClass: 'AWS A5.29', sizes: '1.2, 1.6 mm', description: 'Nickel-bearing flux-cored wire for low-temperature applications requiring high impact toughness.', sortOrder: 41 },
  { name: 'MAILMIG ER70S-6', designation: 'ER70S-6', family: 'gmaw', subcategory: 'GMAW / MIG', awsClass: 'AWS A5.18', sizes: '0.8, 1.0, 1.2, 1.6 mm', description: 'Copper-coated solid MIG wire for CO2 and mixed-gas shielded welding of structural carbon steel.', featured: true, sortOrder: 50 },
  { name: 'MAILMIG ER80S-G', designation: 'ER80S-G', family: 'gmaw', subcategory: 'GMAW / MIG', awsClass: 'AWS A5.28', sizes: '1.0, 1.2 mm', description: 'Higher-strength MIG wire for welding high-strength low-alloy steels.', sortOrder: 51 },
  { name: 'MAILSAW EL-8', designation: 'EL-8', family: 'saw', subcategory: 'SAW Wires', awsClass: 'AWS A5.17', sizes: '2.0, 2.4, 3.15, 4.0 mm', description: 'Low-manganese SAW wire for welding with active fluxes on structural and pressure-vessel steels.', featured: true, sortOrder: 60 },
  { name: 'MAILSAW EM-12K', designation: 'EM-12K', family: 'saw', subcategory: 'SAW Wires', awsClass: 'AWS A5.17', sizes: '2.4, 3.15, 4.0 mm', description: 'Medium-manganese SAW wire for multi-pass welding on heavy plate with neutral fluxes.', sortOrder: 61 },
  { name: 'MAILFLUX FA-38', designation: 'F7A2-EL8', family: 'flux', subcategory: 'SAW Fluxes', awsClass: 'AWS A5.17', sizes: '25 kg bags', description: 'Agglomerated neutral flux for multi-pass welding. Clean bead profile and easy slag removal.', featured: true, sortOrder: 70 },
  { name: 'MAILFLUX FA-40', designation: 'F7A4-EM12K', family: 'flux', subcategory: 'SAW Fluxes', awsClass: 'AWS A5.17', sizes: '25 kg bags', description: 'Agglomerated active flux for single/two-pass welding. Good tolerance to mill scale and rust.', sortOrder: 71 },
];

const SEED_INDUSTRIES = [
  { name: 'Nuclear & FBR', sectorNumber: 1, description: 'Mailam consumables have been qualified and deployed inside India\'s most demanding nuclear programmes — from the 500 MWe Prototype Fast Breeder Reactor (PFBR) at Kalpakkam to pressurised heavy-water reactors operated by NPCIL across the country.', clients: ['NPCIL', 'IGCAR', 'BHAVINI', 'DAE', 'NFC Hyderabad'] },
  { name: 'Defence', sectorNumber: 2, description: 'Electrodes and wires qualified by DGQA for naval vessel construction, submarine hull welding, and ordnance factory fabrication programmes.', clients: ['Indian Navy (DGQA)', 'Mazagon Dock', 'GRSE', 'Ordnance Factory Board'] },
  { name: 'Shipbuilding', sectorNumber: 3, description: 'Classification-society approved welding consumables for merchant shipbuilding — hull, deck, and superstructure fabrication in Indian and international shipyards.', clients: ['Cochin Shipyard', 'Hindustan Shipyard', 'ABG Shipyard', 'L&T Shipbuilding'] },
  { name: 'Power Generation', sectorNumber: 4, description: 'IBR-approved electrodes and wires for boiler, turbine, and balance-of-plant fabrication in thermal, hydro, and nuclear power stations.', clients: ['BHEL', 'NTPC', 'Thermax', 'L&T Power'] },
  { name: 'Oil & Gas', sectorNumber: 5, description: 'Consumables for onshore and offshore pipeline, refinery, and petrochemical plant fabrication — qualified to ASME, API, and project-specific specifications.', clients: ['ONGC', 'Indian Oil', 'BPCL', 'Reliance Industries', 'L&T Hydrocarbon'] },
  { name: 'Heavy Engineering', sectorNumber: 6, description: 'Structural, pressure-vessel, and heavy-plate welding consumables for general heavy engineering fabrication across India.', clients: ['L&T', 'Godrej & Boyce', 'Walchandnagar Industries', 'TRF Limited'] },
];

const SEED_APPROVALS = [
  { name: 'NPCIL', category: 'nuclear', sortOrder: 1 },
  { name: 'IGCAR', category: 'nuclear', sortOrder: 2 },
  { name: 'BHAVINI', category: 'nuclear', sortOrder: 3 },
  { name: 'DAE', category: 'nuclear', sortOrder: 4 },
  { name: 'Indian Navy (DGQA)', category: 'defence', sortOrder: 5 },
  { name: 'Cochin Shipyard', category: 'defence', sortOrder: 6 },
  { name: 'Mazagon Dock', category: 'defence', sortOrder: 7 },
  { name: 'GRSE', category: 'defence', sortOrder: 8 },
  { name: 'BHEL', category: 'power', sortOrder: 9 },
  { name: 'NTPC', category: 'power', sortOrder: 10 },
  { name: 'L&T', category: 'power', sortOrder: 11 },
  { name: 'Thermax', category: 'power', sortOrder: 12 },
  { name: 'ISO 9001:2015 (BSI)', category: 'certification', sortOrder: 13 },
  { name: 'IBR Approved', category: 'certification', sortOrder: 14 },
  { name: 'CE Marking', category: 'certification', sortOrder: 15 },
  { name: 'BIS Licence', category: 'certification', sortOrder: 16 },
];

const SEED_COMPANY = {
  tagline: 'Welding consumables · Pondicherry · Since 1983',
  description: 'Manufacturer of welding consumables since 1983. SMAW electrodes, FCAW, GMAW, SAW wires & fluxes — engineered in Pondicherry, supplied to eleven countries.',
  founded: 1983,
  countries: 11,
  productCount: 80,
  phone1: '+91 413 2677311',
  phone2: '+91 413 2677074',
  phone3: '+91 9150 054 061',
  email: 'mailam@mailamindia.com',
  addressLine1: 'No. 3/17, Mailam Main Road',
  addressLine2: 'Sedarapet',
  city: 'Pondicherry',
  pincode: '605 111',
  country: 'India',
  cin: 'U27109PY1983PTC000XXX',
  isoInfo: 'ISO 9001 — certified by BSI',
};

async function seedData(strapi: Core.Strapi) {
  const productCount = await strapi.documents('api::product.product').count({});
  if (productCount > 0) return;

  strapi.log.info('🌱 Seeding database with initial data...');

  for (const p of SEED_PRODUCTS) {
    await strapi.documents('api::product.product').create({
      data: { ...p, } as any,
      status: 'published',
    });
  }
  strapi.log.info(`  ✓ ${SEED_PRODUCTS.length} products created`);

  const createdIndustries: Record<string, string> = {};
  for (const ind of SEED_INDUSTRIES) {
    const created = await strapi.documents('api::industry.industry').create({
      data: { ...ind, } as any,
      status: 'published',
    });
    createdIndustries[ind.name] = created.documentId;
  }
  strapi.log.info(`  ✓ ${SEED_INDUSTRIES.length} industries created`);

  for (const a of SEED_APPROVALS) {
    await strapi.documents('api::approval.approval').create({
      data: { ...a, } as any,
      status: 'published',
    });
  }
  strapi.log.info(`  ✓ ${SEED_APPROVALS.length} approvals created`);

  await strapi.documents('api::company-info.company-info').create({
    data: { ...SEED_COMPANY } as any,
    status: 'published',
  });
  strapi.log.info('  ✓ Company info created');

  const nuclearId = createdIndustries['Nuclear & FBR'];
  if (nuclearId) {
    await strapi.documents('api::case-study.case-study').create({
      data: {
        title: 'The indigenously developed electrode that welds India\'s first fast breeder reactor',
        eyebrow: 'Case Study · Nuclear',
        lede: 'When IGCAR needed a domestic source for modified stainless-steel electrodes to fabricate the Prototype Fast Breeder Reactor at Kalpakkam, Mailam India delivered a fully indigenous solution — from alloy design to qualification.',
        customer: 'IGCAR / BHAVINI',
        spec: 'Modified E316-15 LN',
        baseMaterial: 'SS 316LN (Mod.)',
        volume: '~100 tonnes',
        body: 'The Prototype Fast Breeder Reactor (PFBR) at Kalpakkam is one of India\'s most ambitious nuclear engineering projects. Mailam India was selected to develop and supply special-grade modified austenitic stainless steel electrodes meeting IGCAR\'s stringent specifications for controlled nitrogen and ultra-low carbon content.',
        industry: { documentId: nuclearId } as any,
        featured: true,
      } as any,
      status: 'published',
    });
    strapi.log.info('  ✓ PFBR case study created');
  }

  strapi.log.info('🌱 Seeding complete!');
}

async function setPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  const apis = ['product', 'industry', 'case-study', 'approval', 'company-info'];
  for (const api of apis) {
    const actions = ['find', 'findOne'];
    for (const action of actions) {
      const existing = await strapi.query('plugin::users-permissions.permission').findOne({
        where: { role: publicRole.id, action: `api::${api}.${api}.${action}` },
      });
      if (!existing) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { role: publicRole.id, action: `api::${api}.${api}.${action}`, enabled: true },
        });
      }
    }
  }
  strapi.log.info('  ✓ Public API permissions configured');
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await seedData(strapi);
    await setPublicPermissions(strapi);
  },
};
