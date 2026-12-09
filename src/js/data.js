/* ==========================================================================
   OrbitX — Centralized Services & Blog Data (Dynamic Query Param Store)
   ========================================================================== */

window.ORBITX_DATA = {
  services: {
    'communication-satellites': {
      id: 'communication-satellites',
      category: 'Connectivity',
      title: 'Communication Satellites (OX-Com)',
      tagline: 'High-throughput Ka/Ku-band and optical laser mesh payloads for global broadband.',
      orbit: 'LEO 550 km / GEO 35,786 km',
      throughput: '100 Gbps Optical Mesh',
      leadTime: '11 Months Bus-to-Launch',
      overview:
        'OrbitX Communication Satellites provide resilient, low-latency connectivity for maritime fleets, aviation corridors, rural telecom backhaul, and sovereign networks. Software-defined payloads allow beam reconfiguration in orbit.',
      features: [
        'Dynamic multi-beam Ka/Ku-band phased array antennas',
        '1550 nm optical inter-satellite laser cross-links (100 Gbps)',
        'AES-256 hardware-encrypted telemetry and payload routing',
        'Krypton Hall-effect electric propulsion for 7–15 year station keeping',
      ],
      faqs: [
        {
          q: 'Can beam footprints be reconfigured after launch?',
          a: 'Yes. Our software-defined radio (SDR) payload allows mission operators to steer beams and reallocate bandwidth dynamically from ground control.',
        },
        {
          q: 'What launch vehicles are compatible with OX-Com?',
          a: 'OX-Com uses a standard 15-inch and 24-inch ESPA/rideshare separation ring compatible with Falcon 9, Ariane 6, PSLV, and Vulcan.',
        },
        {
          q: 'Do you provide turnkey ground station integration?',
          a: 'Every OX-Com contract includes access to OrbitX’s 14 global Ka/Optical ground stations or dedicated on-premise gateway hardware.',
        },
      ],
      tiers: [
        { name: 'Hosted Payload', price: '$450K', period: '/mission', desc: 'Shared OX-500 bus capacity with 50W payload power & S/X downlink.' },
        { name: 'Dedicated LEO Node', price: '$2.4M', period: '/unit', desc: 'Full OX-Com spacecraft with optical cross-link & 24/7 NOC ops.' },
        { name: 'Mesh Constellation', price: 'Custom', period: '6+ units', desc: 'Multi-plane orbital shell with dedicated ground gateway cluster.' },
      ],
    },
    'navigation-satellites': {
      id: 'navigation-satellites',
      category: 'PNT & Timing',
      title: 'Navigation Satellites (OX-Nav)',
      tagline: 'Atomic-clock synchronized PNT augmentation for autonomous aerial and maritime fleets.',
      orbit: 'MEO 20,200 km / LEO-PNT',
      throughput: '<10 cm Positioning',
      leadTime: '14 Months Integration',
      overview:
        'OX-Nav spacecraft deliver high-integrity Positioning, Navigation, and Timing (PNT) signals engineered to resist jamming and spoofing across contested or high-precision industrial environments.',
      features: [
        'Dual-redundant Rubidium & Passive Hydrogen Maser atomic clocks',
        'Multi-frequency L1/L2/L5 + C-band encrypted navigation broadcasts',
        'LEO-PNT augmentation option for 30x stronger ground signal power',
        'Automated orbital clock synchronization via optical cross-links',
      ],
      faqs: [
        {
          q: 'How does OX-Nav improve upon legacy GNSS?',
          a: 'Higher signal power in LEO augmentation shells combined with authenticated navigation messages eliminates urban canyon dropouts and spoofing.',
        },
        {
          q: 'What timing stability is achieved?',
          a: 'Onboard atomic standards maintain sub-nanosecond synchronization across the entire constellation.',
        },
      ],
      tiers: [
        { name: 'PNT Signal Feed', price: '$1,800', period: '/month', desc: 'RTK/PPP correction stream for enterprise autonomous fleets.' },
        { name: 'Hosted PNT Payload', price: '$890K', period: '/mission', desc: 'Regional L-band augmentation payload on OrbitX MEO bus.' },
        { name: 'Sovereign PNT', price: 'Custom', period: 'Turnkey', desc: 'Dedicated orbital plane + regional atomic timing ground segment.' },
      ],
    },
    'earth-observation': {
      id: 'earth-observation',
      category: 'Imagery & SAR',
      title: 'Earth Observation (OX-Eye)',
      tagline: 'Sub-meter panchromatic optical and all-weather X-band SAR imaging.',
      orbit: 'SSO 540 km',
      throughput: '0.35m GSD Resolution',
      leadTime: '10 Months Integration',
      overview:
        'OX-Eye combines high-agility reaction wheels with sub-meter optical telescopes and Synthetic Aperture Radar (SAR) to capture cloud-free surface intelligence day and night.',
      features: [
        '0.35m panchromatic & 1.4m 8-band multispectral optical imaging',
        'X-band SAR mode for penetrating dense cloud cover and night operations',
        'Onboard AI edge processor for instant cloud masking & vessel detection',
        'Rapid <90-second downlink via Ka-band and optical ground terminals',
      ],
      faqs: [
        {
          q: 'What is the revisit rate for priority targets?',
          a: 'Our active SSO constellation achieves sub-6-hour revisit intervals over mid-latitude corridors.',
        },
        {
          q: 'Can we task satellites via API?',
          a: 'Yes. Enterprise and government partners receive REST/GraphQL tasking APIs with automated weather-aware scheduling.',
        },
      ],
      tiers: [
        { name: 'Archive API', price: '$0', period: '/sandbox', desc: 'Open sample catalog & 100 km²/month evaluation imagery.' },
        { name: 'Priority Tasking', price: '$4,200', period: '/month', desc: 'Guaranteed <2 hr emergency tasking + SAR & optical delivery.' },
        { name: 'Dedicated OX-Eye', price: '$3.1M', period: '/unit', desc: 'Sovereign imaging satellite with exclusive downlink encryption.' },
      ],
    },
    'remote-sensing': {
      id: 'remote-sensing',
      category: 'Spectral Science',
      title: 'Remote Sensing (OX-Spec)',
      tagline: '240-band hyperspectral and thermal infrared planetary analytics.',
      orbit: 'SSO 610 km',
      throughput: '400–2500 nm Spectral',
      leadTime: '12 Months Integration',
      overview:
        'OX-Spec instruments resolve subtle chemical, thermal, and biological signatures across agriculture, forestry, mining, and atmospheric methane monitoring.',
      features: [
        '240 contiguous spectral bands across VNIR and SWIR wavelengths',
        'Calibrated thermal infrared (TIR) channel for surface heat mapping',
        '30 km swath width with 5m spatial resolution',
        'Automated radiometric & atmospheric calibration pipeline',
      ],
      faqs: [
        {
          q: 'Which industries benefit most from OX-Spec?',
          a: 'Precision agriculture, energy leak detection (CH4/CO2), coastal water quality monitoring, and mineral exploration.',
        },
        {
          q: 'In what formats is data delivered?',
          a: 'Level-1B radiance and Level-2A surface reflectance delivered as Cloud-Optimized GeoTIFF (COG) and STAC-compliant metadata.',
        },
      ],
      tiers: [
        { name: 'Research Tier', price: '$950', period: '/month', desc: 'Academic & climate-tech access to calibrated spectral cubes.' },
        { name: 'Enterprise Analytics', price: '$5,500', period: '/month', desc: 'Automated NDVI, methane plume & moisture alerts via webhook.' },
        { name: 'Custom Spectrometer', price: 'Custom', period: 'Turnkey', desc: 'Tailored spectral band configuration on OX-500 bus.' },
      ],
    },
    'ground-tracking': {
      id: 'ground-tracking',
      category: 'Ground Network',
      title: 'Ground Station Network (GSaaS)',
      tagline: '14 global S/X/Ka-band and optical ground terminals on demand.',
      orbit: 'Global Latitude Coverage',
      throughput: '99.98% Link Uptime',
      leadTime: '48 Hours Onboarding',
      overview:
        'Tap into OrbitX’s 14 high-latitude and equatorial ground stations for automated TT&C, pass scheduling, and encrypted payload downlink without building your own dishes.',
      features: [
        '9m & 13m full-motion parabolic antennas across Svalbard, Chile, & Bengaluru',
        'Adaptive-optics laser ground terminals for 100 Gbps optical downlinks',
        'Zero-trust fiber backhaul straight to AWS, GCP, or private data centers',
        'Automated conflict-free pass booking API',
      ],
      faqs: [
        {
          q: 'How fast can a new satellite be onboarded?',
          a: 'RF compatibility verification and TLE integration take as little as 48 hours for standard CCSDS protocols.',
        },
        {
          q: 'Do you support S-band uplink and X/Ka-band downlink simultaneously?',
          a: 'Yes, all primary dishes support simultaneous S-band TT&C and high-rate X/Ka-band payload reception.',
        },
      ],
      tiers: [
        { name: 'Pay-Per-Pass', price: '$85', period: '/pass', desc: 'On-demand 12-minute LEO pass with S/X-band telemetry.' },
        { name: 'Constellation Plan', price: '$3,900', period: '/month', desc: '100 guaranteed monthly passes + dedicated fiber routing.' },
        { name: 'Optical Downlink', price: 'Custom', period: 'SLA', desc: 'Priority 100 Gbps laser terminal access with site diversity.' },
      ],
    },
  },

  blogs: [
    {
      id: 'optical-laser-mesh',
      category: 'Engineering',
      title: 'Inside OrbitX’s 100 Gbps Optical Inter-Satellite Laser Mesh',
      date: 'November 18, 2026',
      readTime: '6 min read',
      author: 'Dr. Aravind Nair, Chief Optical Architect',
      excerpt:
        'How free-space 1550 nm laser cross-links eliminate RF spectrum bottlenecks and cut transoceanic routing latency by 42%.',
      content: [
        'Traditional satellite constellations rely heavily on Ka- and Ku-band RF links that face strict regulatory spectrum ceilings and rain-fade attenuation. At OrbitX, our third-generation OX-Com buses replace inter-satellite RF horns with compact 1550 nm optical laser terminals.',
        'Each terminal weighs under 6.5 kg and maintains sub-microradian pointing accuracy across 5,000 km orbital separations—even while spacecraft travel at 7.6 km/s.',
        'By routing packets across an orbital laser ring in vacuum, data travels at the full speed of light in free space rather than through glass fiber (~31% slower). For maritime, aviation, and financial telemetry, that translates into a 42% latency reduction compared to terrestrial subsea cables.',
        'Our upcoming Constellation Mesh-12 deployment in 2028 will scale this architecture to twelve interconnected planes with automated weather-diverse optical downlinks.',
      ],
    },
    {
      id: 'sar-disaster-response',
      category: 'Applications',
      title: 'Sub-2-Hour Flood & Wildfire Mapping With Onboard SAR AI',
      date: 'October 29, 2026',
      readTime: '5 min read',
      author: 'Maya Lindqvist, Lead EO Systems Engineer',
      excerpt:
        'Combining X-band Synthetic Aperture Radar with radiation-hardened edge AI lets emergency teams see through smoke and storm clouds.',
      content: [
        'During cyclones and major wildfires, optical satellites are often blinded by dense cloud cover or thick smoke plumes precisely when emergency responders need imagery the most.',
        'OrbitX’s OX-Eye spacecraft pair 0.35m optical telescopes with X-band Synthetic Aperture Radar (SAR) that penetrates clouds, darkness, and smoke.',
        'Crucially, instead of waiting to downlink gigabytes of raw radar phase history, our onboard radiation-hardened AI accelerator processes flood-extent masks directly in orbit—reducing emergency tasking-to-alert time to under two hours.',
      ],
    },
    {
      id: 'cislunar-relay-2028',
      category: 'Missions',
      title: 'Preparing Lunar-Relay Alpha For 2028 Cislunar Operations',
      date: 'October 11, 2026',
      readTime: '7 min read',
      author: 'Julian Vance, VP of Space Missions',
      excerpt:
        'Critical Design Review milestones for our upcoming cislunar X-band and optical relay orbiter supporting lunar south pole rovers.',
      content: [
        'As robotic landers and surface habitats target the permanently shadowed craters of the lunar south pole, direct-to-Earth line-of-sight becomes intermittent and power-hungry.',
        'Lunar-Relay Alpha enters final Critical Design Review (CDR) with a frozen elliptical lunar orbit engineered to provide 14+ hours of continuous coverage per pass over the south polar region.',
        'Equipped with dual high-gain X-band dishes and a deep-space optical transceiver, the craft will bridge lunar surface assets with OrbitX’s 14 terrestrial ground stations.',
      ],
    },
    {
      id: 'krypton-hall-propulsion',
      category: 'Research',
      title: 'Why We Switched From Xenon To Krypton Hall-Effect Thrusters',
      date: 'September 22, 2026',
      readTime: '4 min read',
      author: 'Dr. Kenji Takahashi, Propulsion Lead',
      excerpt:
        'Cutting propellant cost by 80% while maintaining rapid orbit-raising and guaranteed 5-year de-orbit compliance.',
      content: [
        'Xenon has long been the gold standard for electric Hall-effect thrusters, but global supply volatility and rising constellation launch cadences have made xenon a major cost bottleneck.',
        'OrbitX’s Propulsion Lab spent 18 months qualifying high-purity krypton cathodes and magnetic nozzle geometries on our OX-500 bus.',
        'The result: 80% lower propellant procurement cost, zero compromise on orbital station-keeping precision, and sufficient delta-v reserve to actively de-orbit every spacecraft within 12 months of end-of-life.',
      ],
    },
    {
      id: 'hyperspectral-agriculture',
      category: 'Applications',
      title: 'Precision Agriculture With 240-Band Hyperspectral Cubes',
      date: 'September 04, 2026',
      readTime: '5 min read',
      author: 'Priya Sharma, Remote Sensing Scientist',
      excerpt:
        'Moving beyond basic 4-band NDVI to detect crop nitrogen stress and early fungal outbreaks days before they become visible.',
      content: [
        'Standard multispectral satellites measure broad red and near-infrared bands, which only reveal crop stress after chlorophyll damage has already occurred.',
        'OX-Spec’s 240 narrowband channels capture subtle shifts in the red-edge spectrum (680–750 nm) and shortwave infrared water absorption features.',
        'Agronomists using OrbitX spectral feeds have reduced excess irrigation water by 22% and targeted fungicide applications weeks earlier across test basins.',
      ],
    },
  ],
};
