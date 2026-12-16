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
    sleeper: '#2f444e', glow: '#b8ecff', lamp: '#7fd4f0', lampSoft: '#d4f4ff', gold: '#ecc46a',
    goldDeep: '#a98836', cream: '#eef6f8', rose: '#e08ca6', teal: '#58c8c0', leaf: '#74b884',
    wood: '#705646', woodDeep: '#46362c', steel: '#aac0c8', paper: '#f0f4f2',
  }),
  mood('plum', "Widow's Walk", {
    ceiling: '#241a34', beam: '#34264a', wall: '#432f5c', wallDeep: '#2b1d3d', molding: '#b49ad0',
    floor: '#4e3a64', floorDeep: '#332443', tile: '#6a4f84', rail: '#1e1529', gravel: '#37294a',
    sleeper: '#463858', glow: '#e0c4ff', lamp: '#c09cff', lampSoft: '#ecd8ff', gold: '#f0c264',
    goldDeep: '#ad8630', cream: '#f2eafa', rose: '#ec8caa', teal: '#5cc0c4', leaf: '#80b072',
    wood: '#7a5644', woodDeep: '#4c3428', steel: '#b0a8c4', paper: '#f4eef8',
  }),
  mood('moss', 'Bracken Siding', {
    ceiling: '#1a2a1e', beam: '#283a2a', wall: '#324a34', wallDeep: '#1f3022', molding: '#a0c07e',
    floor: '#3c5238', floorDeep: '#273626', tile: '#4f6a46', rail: '#16201a', gravel: '#2a3a2a',
    sleeper: '#344a34', glow: '#dcf5a8', lamp: '#c0e878', lampSoft: '#ecfac8', gold: '#eec862',
    goldDeep: '#aa8a30', cream: '#f2f4e2', rose: '#e08c94', teal: '#5cbca8', leaf: '#84c46a',
    wood: '#74563a', woodDeep: '#483624', steel: '#a8b4a0', paper: '#f2f4ea',
  }),
  mood('rose', 'The Rose Concourse', {
    ceiling: '#2d1a26', beam: '#402634', wall: '#5a3440', wallDeep: '#3a2028', molding: '#d8a0a0',
    floor: '#5e3a42', floorDeep: '#3e242a', tile: '#7e4e50', rail: '#26161c', gravel: '#3c262c',
    sleeper: '#4c3238', glow: '#ffd0c0', lamp: '#ffa890', lampSoft: '#ffe0d4', gold: '#f2c464',
    goldDeep: '#b08a34', cream: '#faeae2', rose: '#f08496', teal: '#5cb8b0', leaf: '#82b064',
    wood: '#8a5a42', woodDeep: '#563628', steel: '#b4a4a4', paper: '#f8ece4',
  }),
  mood('navy', 'Harbour Line', {
    ceiling: '#141c30', beam: '#1c2840', wall: '#243252', wallDeep: '#161f36', molding: '#8aa4cc',
    floor: '#2c3a58', floorDeep: '#1c263c', tile: '#3a4a6e', rail: '#121a2a', gravel: '#202c44',
    sleeper: '#283650', glow: '#c4d8ff', lamp: '#90b4ff', lampSoft: '#dce8ff', gold: '#eec66a',
    goldDeep: '#a88834', cream: '#eef2fa', rose: '#e08ca2', teal: '#58bcc8', leaf: '#74ae82',
    wood: '#6c5244', woodDeep: '#44342a', steel: '#a4b2c8', paper: '#f0f2f6',
  }),
  mood('amber', 'Copper Works', {
    ceiling: '#2a2016', beam: '#3c2e1e', wall: '#4e3a24', wallDeep: '#33261a', molding: '#c89a58',
    floor: '#56402a', floorDeep: '#382a1c', tile: '#74563a', rail: '#241c14', gravel: '#3a2e20',
    sleeper: '#4a3a28', glow: '#ffd890', lamp: '#ffb860', lampSoft: '#ffe4b8', gold: '#f2c660',
    goldDeep: '#b08a30', cream: '#f8ecd2', rose: '#e08c86', teal: '#58b0a0', leaf: '#78ac5e',
    wood: '#8a6040', woodDeep: '#563c26', steel: '#b0a894', paper: '#f6ecd8',
  }),
  mood('frost', 'Frost Platform', {
    ceiling: '#1c2430', beam: '#28344a', wall: '#34445e', wallDeep: '#222c3e', molding: '#a8c0d8',
    floor: '#3a4a60', floorDeep: '#26323f', tile: '#4e627a', rail: '#18202a', gravel: '#2a3644',
    sleeper: '#324054', glow: '#d0e8ff', lamp: '#a8d0ff', lampSoft: '#e4f2ff', gold: '#ecc66e',
    goldDeep: '#a88838', cream: '#eef4fa', rose: '#dc8ca4', teal: '#5cbcbc', leaf: '#7cb086',
    wood: '#6e5648', woodDeep: '#46382e', steel: '#b0bccc', paper: '#f0f4f8',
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
