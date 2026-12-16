// The station's colours: twelve moods of the night platform, each a full set so a
// plate's scenes are bright and dense, never a pale wash. A mood is picked by a
// plate's index and its colours are shared by both panels.

export const INK = '#171126';

/** One mood: every colour a station scene needs, from ceiling shadow to lamp glow. */
function mood(id, name, c) {
  return {
    id,
    name,
    ceiling: c.ceiling,
    beam: c.beam,
    wall: c.wall,
    wallDeep: c.wallDeep,
    molding: c.molding,
    floor: c.floor,
    floorDeep: c.floorDeep,
    tile: c.tile,
    rail: c.rail,
    gravel: c.gravel,
    sleeper: c.sleeper,
    glow: c.glow,
    lamp: c.lamp,
    lampSoft: c.lampSoft,
    gold: c.gold,
    goldDeep: c.goldDeep,
    cream: c.cream,
    rose: c.rose,
    teal: c.teal,
    leaf: c.leaf,
    wood: c.wood,
    woodDeep: c.woodDeep,
    steel: c.steel,
    paper: c.paper,
    shadow: 'rgba(14, 10, 28, 0.28)',
  };
}

export const MOODS = [
  mood('ember', 'Ember Junction', {
    ceiling: '#2a1c3a', beam: '#3b2a4d', wall: '#4a2f44', wallDeep: '#33202f', molding: '#b9784a',
    floor: '#5a3a3a', floorDeep: '#3f272a', tile: '#7d4f42', rail: '#2b2233', gravel: '#3a2f3d',
    sleeper: '#4a3a44', glow: '#ffd27a', lamp: '#ffb454', lampSoft: '#ffcf8a', gold: '#f2c14e',
    goldDeep: '#b5852f', cream: '#f6e6c8', rose: '#e8798a', teal: '#4fb3a6', leaf: '#6fae5a',
    wood: '#8a5a3c', woodDeep: '#5c3a26', steel: '#9aa3b5', paper: '#f1e6d0',
  }),
  mood('teal', 'Bellwether Halt', {
    ceiling: '#152838', beam: '#1f3a4c', wall: '#24455a', wallDeep: '#16303f', molding: '#7fb3c9',
    floor: '#2f4a52', floorDeep: '#1f333a', tile: '#3f6670', rail: '#15242e', gravel: '#263b44',
    sleeper: '#33474e', glow: '#a8f0e2', lamp: '#7fe0d0', lampSoft: '#c2f5ea', gold: '#f0c96a',
    goldDeep: '#b08f3b', cream: '#eef6ec', rose: '#e98fa0', teal: '#5fd6c2', leaf: '#79c07a',
    wood: '#7c5a3e', woodDeep: '#4e3828', steel: '#a8b6c4', paper: '#f4efdd',
  }),
  mood('plum', 'Cinder Row', {
    ceiling: '#241733', beam: '#332246', wall: '#3f2a55', wallDeep: '#2a1a3b', molding: '#c08ab8',
    floor: '#46304f', floorDeep: '#2e1f38', tile: '#644273', rail: '#201728', gravel: '#332441',
    sleeper: '#463352', glow: '#ffb9e8', lamp: '#f48fd8', lampSoft: '#ffd4f0', gold: '#f3c766',
    goldDeep: '#b28a36', cream: '#f7e9f2', rose: '#f08fae', teal: '#6fd0c9', leaf: '#8bbd6e',
    wood: '#84543f', woodDeep: '#53342a', steel: '#a9a2bf', paper: '#f5ecdf',
  }),
  mood('moss', 'Hollow Stair', {
    ceiling: '#1c2418', beam: '#2a3624', wall: '#34432c', wallDeep: '#222e1e', molding: '#a6b878',
    floor: '#3e4a32', floorDeep: '#2a3323', tile: '#55663f', rail: '#1c2118', gravel: '#2f382a',
    sleeper: '#404a34', glow: '#e8f5a8', lamp: '#d4e878', lampSoft: '#f0f8c4', gold: '#e8c05a',
    goldDeep: '#a8863a', cream: '#f4f0d8', rose: '#e2907e', teal: '#66b8a0', leaf: '#8fc46a',
    wood: '#7a5a38', woodDeep: '#4c3a24', steel: '#a4ad96', paper: '#f3eedb',
  }),
  mood('copper', 'Lantern Mile', {
    ceiling: '#2c201d', beam: '#3e2d28', wall: '#553a30', wallDeep: '#382620', molding: '#d99a6c',
    floor: '#5e4232', floorDeep: '#3d2b22', tile: '#84604a', rail: '#241c19', gravel: '#3b2e28',
    sleeper: '#4e3c32', glow: '#ffd9a0', lamp: '#ffb070', lampSoft: '#ffe0b8', gold: '#f5c45e',
    goldDeep: '#b78a32', cream: '#fbeedd', rose: '#ec8a72', teal: '#5fb8a8', leaf: '#7fae5f',
    wood: '#9a6a42', woodDeep: '#613f28', steel: '#b0a89a', paper: '#f6ecd8',
  }),
  mood('steel', 'Northgate Siding', {
    ceiling: '#1b2230', beam: '#27303f', wall: '#2f3c50', wallDeep: '#202833', molding: '#8fa6c4',
    floor: '#3a4658', floorDeep: '#262e3b', tile: '#4f6075', rail: '#171d26', gravel: '#2c3542',
    sleeper: '#3b4553', glow: '#c4dcff', lamp: '#9cc4ff', lampSoft: '#d7e8ff', gold: '#eec46a',
    goldDeep: '#ab8a38', cream: '#eef3fb', rose: '#e08ca8', teal: '#6fc6d0', leaf: '#7fb47a',
    wood: '#76553c', woodDeep: '#4a3626', steel: '#b6c2d4', paper: '#f2f0ea',
  }),
  mood('rose', 'Violet Quay', {
    ceiling: '#2b1a2d', beam: '#3c263f', wall: '#4f3050', wallDeep: '#341f36', molding: '#d49ab0',
    floor: '#573a4d', floorDeep: '#3a2834', tile: '#765264', rail: '#231825', gravel: '#352739',
    sleeper: '#473547', glow: '#ffc8d8', lamp: '#ff9ab8', lampSoft: '#ffdbe6', gold: '#f2c266',
    goldDeep: '#b38c34', cream: '#fbeaf0', rose: '#f093a8', teal: '#62c0b8', leaf: '#85b56e',
    wood: '#86563f', woodDeep: '#55352a', steel: '#b0a4b4', paper: '#f7ecec',
  }),
  mood('amber', 'Saltmarsh Halt', {
    ceiling: '#282016', beam: '#3a2e20', wall: '#4c3c28', wallDeep: '#32271a', molding: '#d4b078',
    floor: '#574630', floorDeep: '#382c1e', tile: '#77603e', rail: '#221c14', gravel: '#3a3020',
    sleeper: '#4a3e2a', glow: '#ffe3a0', lamp: '#ffc868', lampSoft: '#ffeec0', gold: '#f4c65c',
    goldDeep: '#b18a32', cream: '#fbf2dc', rose: '#e58c78', teal: '#5cb0a0', leaf: '#86ac5c',
    wood: '#96663c', woodDeep: '#5e4026', steel: '#aca494', paper: '#f8efdb',
  }),
  mood('ice', 'Frostmarket Stop', {
    ceiling: '#1c2731', beam: '#283642', wall: '#314250', wallDeep: '#1f2b33', molding: '#9cbccc',
    floor: '#3a4b57', floorDeep: '#263239', tile: '#4e6472', rail: '#161f26', gravel: '#2b3740',
    sleeper: '#3a4750', glow: '#d0f4ff', lamp: '#9fe4ff', lampSoft: '#ddf8ff', gold: '#ecc66e',
    goldDeep: '#a98838', cream: '#eef6fa', rose: '#e58ca4', teal: '#62c8c8', leaf: '#79ac84',
    wood: '#735440', woodDeep: '#48342a', steel: '#b8c8d0', paper: '#f1f2ee',
  }),
  mood('jade', 'Oracle Arcade', {
    ceiling: '#152420', beam: '#1f342c', wall: '#284438', wallDeep: '#182c24', molding: '#8cc4a4',
    floor: '#305044', floorDeep: '#1f352c', tile: '#3e6656', rail: '#14211c', gravel: '#243a32',
    sleeper: '#324a40', glow: '#b8f5d4', lamp: '#84e8b4', lampSoft: '#d2fae6', gold: '#eec86a',
    goldDeep: '#ab8a36', cream: '#ecf7ee', rose: '#e08ca4', teal: '#5cd0b0', leaf: '#7cc46a',
    wood: '#78583c', woodDeep: '#4a3626', steel: '#a6b8ac', paper: '#f0f5ec',
  }),
  mood('crimson', 'Redcap Terminus', {
    ceiling: '#2b161c', beam: '#3d2028', wall: '#552a34', wallDeep: '#361a20', molding: '#d49a8c',
    floor: '#5a3238', floorDeep: '#3a2024', tile: '#7a4448', rail: '#22161a', gravel: '#382428',
    sleeper: '#4a2e32', glow: '#ffc0a8', lamp: '#ff9478', lampSoft: '#ffd8c8', gold: '#f2c260',
    goldDeep: '#b08a30', cream: '#f9e8e0', rose: '#f08292', teal: '#5cb8ac', leaf: '#82ae62',
    wood: '#8a5640', woodDeep: '#573428', steel: '#b0a0a0', paper: '#f6e9e2',
  }),
  mood('dusk', 'Twilight Junction', {
    ceiling: '#211a33', beam: '#2f2745', wall: '#3c3158', wallDeep: '#281f3b', molding: '#a894cc',
    floor: '#463a5e', floorDeep: '#2e2740', tile: '#5e4f7a', rail: '#1c1728', gravel: '#312a44',
    sleeper: '#403858', glow: '#d4c4ff', lamp: '#b49cff', lampSoft: '#e2d8ff', gold: '#eec468',
    goldDeep: '#a98836', cream: '#f0ecfa', rose: '#e88ca8', teal: '#62c0c0', leaf: '#7fb476',
    wood: '#7c5a44', woodDeep: '#4e382c', steel: '#aca8c0', paper: '#f2eef8',
  }),
];

export function moodAt(index) {
  return MOODS[index % MOODS.length];
}
