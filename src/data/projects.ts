import { placeholder, type PlaceholderImage } from "@/lib/images";

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Interiors"
  | "Public";

export type ProjectImage = {
  image: PlaceholderImage;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  client: string;
  area: string;
  services: string[];
  photography: string;
  summary: string;
  description: string;
  heroImage: PlaceholderImage;
  gallery: ProjectImage[];
  drawings: ProjectImage[];
  awards?: string[];
};

export const categories: ProjectCategory[] = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Interiors",
  "Public",
];

export const projects: Project[] = [
  {
    slug: "hollow-ridge-house",
    title: "Hollow Ridge House",
    category: "Residential",
    location: "Franschhoek, Western Cape",
    year: "2024",
    client: "Private residence",
    area: "390 sqm",
    services: ["Concept Design", "Design Development", "Construction Documentation", "Interior Architecture"],
    photography: "Kagiso Modise",
    summary: "A low, timber-framed home set into a sloped vineyard site.",
    description:
      "Hollow Ridge House steps down the contour of a vineyard hillside, its timber frame and deep overhangs shaped by the seasonal light and wind of the valley. Interior and exterior blur through full-height glazing and a continuous stone datum that grounds the plan. Every room was oriented around an existing view corridor, so the house reveals the landscape gradually as you move through it rather than all at once.",
    heroImage: placeholder("hollow-ridge-hero", 2400, 1500),
    gallery: [
      { image: placeholder("hollow-ridge-1", 1600, 2000), caption: "Entry courtyard, looking toward the vineyard" },
      { image: placeholder("hollow-ridge-2", 2000, 1333), caption: "Living pavilion at dusk" },
      { image: placeholder("hollow-ridge-3", 1600, 2000), caption: "Stone datum wall and kitchen threshold" },
      { image: placeholder("hollow-ridge-4", 2000, 1333), caption: "Primary suite terrace" },
      { image: placeholder("hollow-ridge-5", 1600, 1200), caption: "Timber overhang detail" },
    ],
    drawings: [
      { image: placeholder("hollow-ridge-plan", 2000, 1400), caption: "Ground floor plan" },
      { image: placeholder("hollow-ridge-section", 2000, 1200), caption: "Long section through the living pavilion" },
    ],
    awards: ["SAIA Award for Architecture, 2024"],
  },
  {
    slug: "birchwood-residence",
    title: "Birchwood Residence",
    category: "Residential",
    location: "Knysna, Western Cape",
    year: "2022",
    client: "Private residence",
    area: "290 sqm",
    services: ["Concept Design", "Design Development", "Construction Documentation"],
    photography: "Werner du Toit",
    summary: "A courtyard house organized around a mature stand of yellowwood trees.",
    description:
      "Rather than clear the site, the house was planned around an existing stand of yellowwood trees, forming a private courtyard at its center. Board-formed concrete and cedar siding weather together, tying the home to its forested surroundings. The courtyard functions as an outdoor room used nearly year-round, with sliding glass walls that fully open the living spaces to it.",
    heroImage: placeholder("birchwood-hero", 2400, 1600),
    gallery: [
      { image: placeholder("birchwood-1", 1600, 1067), caption: "Courtyard among the yellowwoods" },
      { image: placeholder("birchwood-2", 1600, 2000), caption: "Concrete and cedar facade" },
      { image: placeholder("birchwood-3", 2000, 1333), caption: "Living room opening to courtyard" },
      { image: placeholder("birchwood-4", 1600, 2000), caption: "Stair detail" },
    ],
    drawings: [
      { image: placeholder("birchwood-plan", 2000, 1400), caption: "Site and ground floor plan" },
      { image: placeholder("birchwood-sketch", 2000, 1500), caption: "Early concept sketch" },
    ],
  },
  {
    slug: "orchard-lane-addition",
    title: "Orchard Lane Addition",
    category: "Residential",
    location: "Somerset West, Western Cape",
    year: "2020",
    client: "Private residence",
    area: "88 sqm addition",
    services: ["Renovations", "Concept Design", "Construction Documentation"],
    photography: "Kagiso Modise",
    summary: "A quiet rear addition that opens a 1950s suburban home to its garden.",
    description:
      "A restrained addition to a 1950s suburban home replaces a closed-off rear wall with a glazed living space opening onto the garden. New materials were chosen to sit quietly alongside the original brick and board-formed concrete, so the addition reads as considered rather than conspicuous.",
    heroImage: placeholder("orchard-lane-hero", 2400, 1500),
    gallery: [
      { image: placeholder("orchard-lane-1", 2000, 1333), caption: "New glazed living space" },
      { image: placeholder("orchard-lane-2", 1600, 2000), caption: "Threshold between old and new" },
      { image: placeholder("orchard-lane-3", 1600, 1200), caption: "Garden facade" },
    ],
    drawings: [
      { image: placeholder("orchard-lane-plan", 2000, 1400), caption: "Existing and proposed floor plan" },
    ],
  },
  {
    slug: "linden-street-studio",
    title: "Linden Street Studio",
    category: "Commercial",
    location: "Maboneng, Johannesburg",
    year: "2023",
    client: "Maboneng Collective",
    area: "1,670 sqm",
    services: ["Renovations", "Master Planning", "Interior Architecture", "Project Management"],
    photography: "Nadia Adams",
    summary: "An adaptive reuse of a 1920s warehouse into creative studio space.",
    description:
      "The original brick shell and heavy timber structure of a 1920s warehouse were retained and restored, with new insertions kept lightweight and reversible. Skylights were added along the north bay to bring even daylight into the working studios below, and a new mezzanine level houses shared production space without touching the historic trusses.",
    heroImage: placeholder("linden-street-hero", 2400, 1350),
    gallery: [
      { image: placeholder("linden-street-1", 2000, 1333), caption: "Original timber trusses, restored" },
      { image: placeholder("linden-street-2", 1600, 2000), caption: "North bay skylights" },
      { image: placeholder("linden-street-3", 2000, 1333), caption: "Shared studio floor" },
      { image: placeholder("linden-street-4", 1600, 1200), caption: "New mezzanine stair" },
    ],
    drawings: [
      { image: placeholder("linden-street-plan", 2000, 1400), caption: "Ground floor plan" },
      { image: placeholder("linden-street-axo", 2000, 1500), caption: "Structural axonometric" },
    ],
    awards: ["Adaptive Reuse Award, SAIA Gauteng, 2023"],
  },
  {
    slug: "founders-row-offices",
    title: "Founders Row Offices",
    category: "Commercial",
    location: "Sandton, Johannesburg",
    year: "2022",
    client: "Founders Row Partners",
    area: "3,900 sqm",
    services: ["Master Planning", "Concept Design", "Construction Documentation", "3D Visualisation"],
    photography: "Nadia Adams",
    summary: "A ground-up office building organized around a full-height atrium.",
    description:
      "Founders Row Offices stacks flexible floorplates around a full-height atrium that draws daylight deep into the plan and gives every tenant a shared civic space at its center. A perforated stone screen wraps the upper floors, moderating solar gain while giving the building a quiet, textured presence on the street.",
    heroImage: placeholder("founders-row-hero", 2400, 1600),
    gallery: [
      { image: placeholder("founders-row-1", 1600, 2000), caption: "Atrium, looking up" },
      { image: placeholder("founders-row-2", 2000, 1333), caption: "Stone screen facade detail" },
      { image: placeholder("founders-row-3", 2000, 1333), caption: "Ground floor lobby" },
      { image: placeholder("founders-row-4", 1600, 1200), caption: "Typical office floor" },
    ],
    drawings: [
      { image: placeholder("founders-row-plan", 2000, 1400), caption: "Typical floor plan" },
      { image: placeholder("founders-row-section", 2000, 1200), caption: "Building section through atrium" },
    ],
  },
  {
    slug: "meridian-pavilion",
    title: "Meridian Pavilion",
    category: "Public",
    location: "Bloemfontein, Free State",
    year: "2023",
    client: "Mangaung Metropolitan Municipality",
    area: "630 sqm",
    services: ["Concept Design", "Design Development", "Construction Documentation", "Planning Applications"],
    photography: "Kagiso Modise",
    summary: "A civic pavilion oriented to the solstice sun paths.",
    description:
      "Meridian Pavilion marks the seasonal transitions with two axes aligned to the solstice sunrise and sunset. A folded concrete roof shelters a flexible civic space that hosts markets, performances, and community gatherings throughout the year, with deep eaves providing shade against the Free State summer sun.",
    heroImage: placeholder("meridian-hero", 2400, 1500),
    gallery: [
      { image: placeholder("meridian-1", 2000, 1333), caption: "Folded concrete roof at solstice" },
      { image: placeholder("meridian-2", 1600, 2000), caption: "Community market beneath the pavilion" },
      { image: placeholder("meridian-3", 2000, 1333), caption: "Underside of the folded roof" },
    ],
    drawings: [
      { image: placeholder("meridian-plan", 2000, 1400), caption: "Site plan with solstice axes" },
      { image: placeholder("meridian-sketch", 2000, 1500), caption: "Roof-fold concept sketch" },
    ],
    awards: ["SAIA Free State Design Award, 2023"],
  },
  {
    slug: "cold-spring-library",
    title: "Cold Spring Library",
    category: "Public",
    location: "Clarens, Free State",
    year: "2021",
    client: "Dihlabeng Municipal Library Board",
    area: "880 sqm",
    services: ["Concept Design", "Design Development", "Construction Documentation", "Sustainable Design"],
    photography: "Werner du Toit",
    summary: "A small public library wrapped in a reading porch.",
    description:
      "A deep, covered porch wraps the reading rooms of this small public library, offering shaded outdoor seating in summer and passive solar warmth in winter. Locally quarried sandstone anchors the building to the Free State landscape, and a super-insulated envelope keeps operating costs low for the town.",
    heroImage: placeholder("cold-spring-hero", 2400, 1600),
    gallery: [
      { image: placeholder("cold-spring-1", 1600, 2000), caption: "Reading porch, west elevation" },
      { image: placeholder("cold-spring-2", 2000, 1333), caption: "Main reading room" },
      { image: placeholder("cold-spring-3", 2000, 1333), caption: "Local sandstone base detail" },
    ],
    drawings: [
      { image: placeholder("cold-spring-plan", 2000, 1400), caption: "Ground floor plan" },
    ],
  },
  {
    slug: "saltmarsh-inn",
    title: "Saltmarsh Inn",
    category: "Hospitality",
    location: "Langebaan, Western Cape",
    year: "2024",
    client: "Saltmarsh Hospitality Group",
    area: "2,040 sqm, 24 keys",
    services: ["Master Planning", "Concept Design", "Interior Architecture", "Construction Documentation"],
    photography: "Nadia Adams",
    summary: "A dune-side inn of weathered cedar cabins around a shared hearth building.",
    description:
      "Saltmarsh Inn gathers twenty-four cabins loosely around a central hearth building that hosts the dining room, lounge, and library. Weathered cedar cladding and low, dune-hugging rooflines were chosen to let the lagoon grasses and shoreline remain the dominant presence on the site.",
    heroImage: placeholder("saltmarsh-hero", 2400, 1500),
    gallery: [
      { image: placeholder("saltmarsh-1", 2000, 1333), caption: "Cabins among the dune grass" },
      { image: placeholder("saltmarsh-2", 1600, 2000), caption: "Hearth building at dusk" },
      { image: placeholder("saltmarsh-3", 2000, 1333), caption: "Guest cabin interior" },
      { image: placeholder("saltmarsh-4", 1600, 1200), caption: "Shared lounge and library" },
    ],
    drawings: [
      { image: placeholder("saltmarsh-plan", 2000, 1400), caption: "Site master plan" },
      { image: placeholder("saltmarsh-cabin-plan", 2000, 1500), caption: "Typical cabin floor plan" },
    ],
    awards: ["Boutique Hotel Design Award, Western Cape, 2024"],
  },
  {
    slug: "amber-canyon-lodge",
    title: "Amber Canyon Lodge",
    category: "Hospitality",
    location: "Cederberg, Western Cape",
    year: "2021",
    client: "Amber Canyon Resorts",
    area: "3,250 sqm, 40 keys",
    services: ["Concept Design", "Design Development", "Construction Documentation", "Sustainable Design"],
    photography: "Kagiso Modise",
    summary: "A desert lodge of rammed earth walls stepped into red rock terrain.",
    description:
      "Amber Canyon Lodge is built from rammed earth walls tinted to match the surrounding red rock, stepping down the rocky terrain in a series of low terraces. Passive cooling strategies, thermal mass, and deep shaded verandas keep guest rooms comfortable through the summer heat with minimal mechanical intervention.",
    heroImage: placeholder("amber-canyon-hero", 2400, 1600),
    gallery: [
      { image: placeholder("amber-canyon-1", 1600, 2000), caption: "Rammed earth walls at sunset" },
      { image: placeholder("amber-canyon-2", 2000, 1333), caption: "Terraced guest wing" },
      { image: placeholder("amber-canyon-3", 2000, 1333), caption: "Shaded veranda" },
    ],
    drawings: [
      { image: placeholder("amber-canyon-plan", 2000, 1400), caption: "Terrace site plan" },
    ],
  },
  {
    slug: "kestrel-loft-interiors",
    title: "Kestrel Loft Interiors",
    category: "Interiors",
    location: "Woodstock, Cape Town",
    year: "2023",
    client: "Private residence",
    area: "240 sqm",
    services: ["Interior Architecture", "Renovations", "3D Visualisation"],
    photography: "Werner du Toit",
    summary: "A full interior renovation of a converted industrial loft.",
    description:
      "The interior architecture of this converted loft strips back later alterations to expose the original cast-iron columns and timber ceiling, then organizes new living spaces loosely around them. Warm plaster, white oak, and blackened steel were chosen as a restrained material palette that lets the original structure remain the protagonist.",
    heroImage: placeholder("kestrel-loft-hero", 2400, 1500),
    gallery: [
      { image: placeholder("kestrel-loft-1", 2000, 1333), caption: "Living space beneath original timber ceiling" },
      { image: placeholder("kestrel-loft-2", 1600, 2000), caption: "Kitchen and cast-iron column" },
      { image: placeholder("kestrel-loft-3", 1600, 2000), caption: "Primary bedroom" },
      { image: placeholder("kestrel-loft-4", 2000, 1333), caption: "Study nook" },
    ],
    drawings: [
      { image: placeholder("kestrel-loft-plan", 2000, 1400), caption: "Furniture floor plan" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { previous, next };
}
