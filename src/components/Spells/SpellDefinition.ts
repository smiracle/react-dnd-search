class SpellDefinition {
  name: string;
  desc: string;
  range: string;
  level: number;
  page: string;
  source: string;
  casterClass: string;
  school: string;
  ritual: boolean;
  concentration: boolean;
  components: string;
  duration: string;
  material?: string;
  castingTime?: string;
  higherLevel?: string;
  archetype?: string;
  patrons?: string;
  domains?: string;
  oaths?: string;
  circles?: string;
  gif?: string;

  constructor(
    name: string,
    desc: string,
    range: string,
    level: number,
    page: string,
    source: string,
    casterClass: string,
    school: string,
    ritual: boolean,
    concentration: boolean,
    components: string,
    duration: string,
    material?: string,
    castingTime?: string,
    higherLevel?: string,
    archetype?: string,
    patrons?: string,
    domains?: string,
    oaths?: string,
    circles?: string,
    gif?: string
  ) {
    this.name = name;
    this.desc = desc;
    this.range = range;
    this.level = level;
    this.page = page;
    this.source = source;
    this.casterClass = casterClass;
    this.school = school;
    this.ritual = ritual;
    this.concentration = concentration;
    this.components = components;
    this.duration = duration;
    this.material = material;
    this.castingTime = castingTime;
    this.higherLevel = higherLevel;
    this.archetype = archetype;
    this.patrons = patrons;
    this.domains = domains;
    this.oaths = oaths;
    this.circles = circles;
    this.gif = gif;
  }
}
export default SpellDefinition;
