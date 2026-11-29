import { ITEMS, STANDARD } from './data.js';

export const RULES = Object.freeze({
  character: { fiveBase: 0.006, fiveSoft: 74, fiveStep: 0.06, fiveHard: 90, fourBase: 0.051, fourHard: 10, upFive: 0.5, upFour: 0.5 },
  chronicled: { fiveBase: 0.006, fiveSoft: 74, fiveStep: 0.06, fiveHard: 90, fourBase: 0.051, fourHard: 10, upFive: 0.5, upFour: 0 },
  standard: { fiveBase: 0.006, fiveSoft: 74, fiveStep: 0.06, fiveHard: 90, fourBase: 0.051, fourHard: 10, upFive: 0, upFour: 0 },
  weapon: { fiveBase: 0.007, fiveSoft: 63, fiveStep: (1 - 0.007) / 18, fiveHard: 80, fourBase: 0.06, fourHard: 10, upFive: 0.75, upFour: 0.75 },
});

export function createPoolState() {
  return {
    five: 0,
    four: 0,
    guaranteed: false,
    fourGuaranteed: false,
    fate: 0,
    // Community reconstruction of Capturing Radiance: 0 → 1 → 2 → 3.
    // Normal small-pity wins decrement it, losses increment it, Radiance resets it to 1.
    radiance: 0,
    // Total character-banner wishes since the previous featured five-star character.
    upPity: 0,
  };
}

export function getFiveRate(type, nextPity) {
  const rule = RULES[type] || RULES.character;
  if (nextPity >= rule.fiveHard) return 1;
  if (nextPity < rule.fiveSoft) return rule.fiveBase;
  return Math.min(1, rule.fiveBase + (nextPity - rule.fiveSoft + 1) * rule.fiveStep);
}

export function getFourRate(type, nextPity) {
  const rule = RULES[type] || RULES.character;
  if (nextPity >= rule.fourHard) return 1;
  if (type === 'weapon') {
    // Approximation calibrated toward the official 14.5% consolidated rate.
    if (nextPity === 8) return 0.5;
    if (nextPity === 9) return 0.85;
    return rule.fourBase;
  }
  if (nextPity === 9) return 0.5255;
  return rule.fourBase;
}

export function getRadianceChance(counter) {
  if (counter >= 3) return 1;
  // The 6% step is a community reconstruction, not an officially published value.
  if (counter === 2) return 0.06;
  return 0.00018;
}

function pick(list, rng) {
  if (!list?.length) throw new Error('Cannot pick from an empty item pool');
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
}

function without(list, excluded) {
  const ids = new Set(excluded);
  return list.filter(id => !ids.has(id));
}

function offFourPool(featured, includeCharacters = true) {
  const pool = [
    ...(includeCharacters ? without(STANDARD.fourCharacters, featured) : []),
    ...without(STANDARD.fourWeapons, featured),
  ];
  return pool.length ? pool : featured;
}

function resolveCharacterFive(banner, state, rng) {
  const featured = banner.featured5[0];
  if (state.guaranteed) {
    state.guaranteed = false;
    return { itemId: featured, isUp: true, mechanic: 'guaranteed', isRadiance: false };
  }

  const radianceChance = getRadianceChance(state.radiance);
  if (rng() < radianceChance) {
    state.radiance = 1;
    return { itemId: featured, isUp: true, mechanic: 'radiance', isRadiance: true };
  }

  if (rng() < 0.5) {
    state.radiance = Math.max(0, state.radiance - 1);
    return { itemId: featured, isUp: true, mechanic: 'up', isRadiance: false };
  }

  state.guaranteed = true;
  state.radiance = Math.min(3, state.radiance + 1);
  return { itemId: pick(STANDARD.fiveCharacters, rng), isUp: false, mechanic: 'off', isRadiance: false };
}

function resolveCharacterFour(banner, state, rng) {
  if (state.fourGuaranteed) {
    state.fourGuaranteed = false;
    return { itemId: pick(banner.featured4, rng), isUp: true, mechanic: 'four-guaranteed' };
  }
  if (rng() < 0.5) {
    return { itemId: pick(banner.featured4, rng), isUp: true, mechanic: 'four-up' };
  }
  state.fourGuaranteed = true;
  return { itemId: pick(offFourPool(banner.featured4, true), rng), isUp: false, mechanic: 'four-off' };
}

function resolveWeaponFive(banner, state, rng) {
  const target = banner.target || banner.featured5[0];
  if (state.fate >= 1) {
    state.fate = 0;
    state.guaranteed = false;
    return { itemId: target, isUp: true, mechanic: 'fate' };
  }

  let itemId;
  let mechanic;
  if (state.guaranteed) {
    itemId = pick(banner.featured5, rng);
    state.guaranteed = false;
    mechanic = 'guaranteed';
  } else if (rng() < 0.75) {
    itemId = pick(banner.featured5, rng);
    mechanic = 'up';
  } else {
    itemId = pick(STANDARD.fiveWeapons, rng);
    state.guaranteed = true;
    mechanic = 'off';
  }

  const isTarget = itemId === target;
  state.fate = isTarget ? 0 : 1;
  return { itemId, isUp: isTarget, mechanic: isTarget ? mechanic : `${mechanic}-non-target` };
}

function resolveWeaponFour(banner, state, rng) {
  if (state.fourGuaranteed) {
    state.fourGuaranteed = false;
    return { itemId: pick(banner.featured4, rng), isUp: true, mechanic: 'four-guaranteed' };
  }
  if (rng() < 0.75) {
    return { itemId: pick(banner.featured4, rng), isUp: true, mechanic: 'four-up' };
  }
  state.fourGuaranteed = true;
  return { itemId: pick(offFourPool(banner.featured4, false), rng), isUp: false, mechanic: 'four-off' };
}

function resolveChronicledFive(banner, state, rng) {
  const target = banner.target;
  const targetKind = ITEMS.get(target)?.kind;
  const sameKind = banner.fivePool.filter(id => ITEMS.get(id)?.kind === targetKind);
  if (state.fate >= 1) {
    state.fate = 0;
    return { itemId: target, isUp: true, mechanic: 'fate' };
  }
  if (rng() < 0.5) {
    return { itemId: target, isUp: true, mechanic: 'target' };
  }
  const alternatives = sameKind.filter(id => id !== target);
  if (!alternatives.length) {
    return { itemId: target, isUp: true, mechanic: 'target' };
  }
  state.fate = 1;
  return { itemId: pick(alternatives, rng), isUp: false, mechanic: 'off' };
}

function resolveStandardFive(state, rng) {
  const useCharacter = rng() < 0.5;
  return {
    itemId: pick(useCharacter ? STANDARD.fiveCharacters : STANDARD.fiveWeapons, rng),
    isUp: false,
    mechanic: 'standard',
  };
}

export function wish(banner, previousState, rng = Math.random) {
  if (!banner || !RULES[banner.type]) throw new Error('Unknown banner type');
  const state = { ...createPoolState(), ...previousState };
  const nextFivePity = state.five + 1;
  const nextFourPity = state.four + 1;
  const isFive = rng() < getFiveRate(banner.type, nextFivePity);
  const isFour = !isFive && rng() < getFourRate(banner.type, nextFourPity);
  let resolution;

  if (isFive) {
    if (banner.type === 'character') resolution = resolveCharacterFive(banner, state, rng);
    else if (banner.type === 'weapon') resolution = resolveWeaponFive(banner, state, rng);
    else if (banner.type === 'chronicled') resolution = resolveChronicledFive(banner, state, rng);
    else resolution = resolveStandardFive(state, rng);
  } else if (isFour) {
    if (banner.type === 'character') resolution = resolveCharacterFour(banner, state, rng);
    else if (banner.type === 'weapon') resolution = resolveWeaponFour(banner, state, rng);
    else if (banner.type === 'chronicled') resolution = { itemId: pick(banner.fourPool, rng), isUp: false, mechanic: 'pool' };
    else {
      const pool = [...STANDARD.fourCharacters, ...STANDARD.fourWeapons];
      resolution = { itemId: pick(pool, rng), isUp: false, mechanic: 'standard' };
    }
  } else {
    resolution = { itemId: pick(STANDARD.threeWeapons, rng), isUp: false, mechanic: 'standard' };
  }

  const item = ITEMS.get(resolution.itemId);
  if (!item) throw new Error(`Unknown item: ${resolution.itemId}`);
  const isUpCharacter = banner.type === 'character' && isFive && resolution.isUp && item.kind === 'character';
  const upCost = isUpCharacter ? (state.upPity || 0) + 1 : null;
  if (banner.type === 'character') state.upPity = isUpCharacter ? 0 : (state.upPity || 0) + 1;
  state.five = isFive ? 0 : nextFivePity;
  state.four = isFive || isFour ? 0 : nextFourPity;

  return {
    result: {
      itemId: item.id,
      name: item.name,
      kind: item.kind,
      rarity: item.rarity,
      poolType: banner.type,
      bannerId: banner.id,
      bannerName: banner.name,
      pity5: isFive ? nextFivePity : null,
      pity4: isFour ? nextFourPity : null,
      upCost,
      isUp: Boolean(resolution.isUp),
      isRadiance: Boolean(resolution.isRadiance),
      mechanic: resolution.mechanic,
    },
    state,
  };
}

export function simulateWishes(banner, initialState, count, rng = Math.random) {
  if (!Number.isInteger(count) || count < 1 || count > 100000) {
    throw new Error('Wish count must be an integer between 1 and 100000');
  }
  let state = { ...createPoolState(), ...initialState };
  const results = [];
  for (let index = 0; index < count; index += 1) {
    const draw = wish(banner, state, rng);
    state = draw.state;
    results.push(draw.result);
  }
  return { results, state };
}
