// One mood: every colour a station scene needs, from ceiling shadow to lamp glow.
// A mood is a flat record, so a painting reads `mood.wall`, never a lookup.
export function mood(id, name, c) {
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
