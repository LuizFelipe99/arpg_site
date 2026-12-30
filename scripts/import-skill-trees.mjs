import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const gameDirectory = process.argv[2];
const treeOutputDirectory = 'src/app/data/skill-trees';
const iconOutputDirectory = 'public/images/skills';

const heroIdByTreeId = {
  pyromancer: 'elementalista',
  reaper: 'ceifador',
  necromancer: 'necromante',
  berserker: 'viking',
  guardian: 'guardiao',
  blade_dancer: 'duelista',
  volley: 'saraivada',
  venom: 'peconha',
  marksman: 'atirador',
};

const upgradeTiers = { root: 0, path: 1, tip: 2 };
const localizedText = String.raw`(?:Localizable\()?"([^"]*)"\)?`;

if (!gameDirectory) {
  throw new Error(
    'Informe a pasta do jogo: node scripts/import-skill-trees.mjs C:\\caminho\\do\\arpg',
  );
}

async function readTable(tableName) {
  return JSON.parse(await readFile(join(gameDirectory, 'data', `${tableName}.json`), 'utf8'));
}

async function readSource(relativePath) {
  return readFile(join(gameDirectory, 'scripts', relativePath), 'utf8');
}

function readLabels(source, enumName, valuePattern, createLabel) {
  const pattern = new RegExp(String.raw`\[${enumName}\.(\w+)\]\s*=\s*${valuePattern}`, 'g');
  return Object.fromEntries(
    [...source.matchAll(pattern)].map(([, key, ...values]) => [key, createLabel(...values)]),
  );
}

function formatNumber(value, maximumFractionDigits) {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits }).format(value);
}

function formatPercentage(value, maximumFractionDigits = 0) {
  return `${formatNumber(value * 100, maximumFractionDigits)}%`;
}

function formatValue(value, format) {
  if (format.startsWith('P')) {
    return formatPercentage(value, Number(format.slice(1)));
  }

  return formatNumber(value, 2);
}

function chooseForm(label, amount) {
  const forms = label.split('|');
  return amount > 1 ? forms.at(-1) : forms[0];
}

const [trees, skills, passives, augments, elements, augmentTiers] = await Promise.all(
  ['skill_trees', 'skills', 'passives', 'augments', 'elements', 'augment_tiers'].map(readTable),
);
const describerSource = await readSource('Interface/SkillDescriber.cs');
const statSource = await readSource('Items/StatFormatter.cs');

const modifierLabels = readLabels(
  describerSource,
  'SkillModifier',
  String.raw`\(${localizedText}, "([^"]+)"\)`,
  (label, format) => ({ label, format }),
);
const countLabels = readLabels(describerSource, 'SkillKind', localizedText, (label) => label);
const pathLabels = readLabels(
  describerSource,
  'SkillTransformation',
  String.raw`\(${localizedText}, ${localizedText}\)`,
  (count, power) => ({ count, power }),
);
const pathPowerFormats = readLabels(
  describerSource,
  'SkillTransformation',
  '"([^"]+)"',
  (format) => format,
);
const statLabels = readLabels(
  statSource,
  'StatType',
  String.raw`\(${localizedText}, (true|false)\)`,
  (label, isPercentage) => ({ label, isPercentage: isPercentage === 'true' }),
);

const skillById = new Map(skills.map((skill) => [skill.id, skill]));
const passiveById = new Map(passives.map((passive) => [passive.id, passive]));
const elementById = new Map(elements.map((element) => [element.element, element]));
const usedIconPaths = new Set();

function registerIcon(iconPath) {
  usedIconPaths.add(iconPath);
  return basename(iconPath);
}

function findModifierLabel(modifier, skill, transformation) {
  if (modifier === 'Count') {
    return { label: countLabels[skill.kind], format: '0' };
  }

  if (modifier === 'TransformationCount') {
    return { label: pathLabels[transformation]?.count, format: '0' };
  }

  if (modifier === 'TransformationPower') {
    return {
      label: pathLabels[transformation]?.power,
      format: pathPowerFormats[transformation] ?? 'P0',
    };
  }

  return modifierLabels[modifier];
}

function describeModifier(effect, skill, transformation, isPath) {
  const modifierLabel = findModifierLabel(effect.modifier, skill, transformation);
  if (!modifierLabel?.label) {
    return null;
  }

  const isPathValue = isPath && effect.modifier.startsWith('Transformation');
  const sign = effect.valuePerRank < 0 || isPathValue ? '' : '+';
  const label = chooseForm(modifierLabel.label, effect.valuePerRank);
  return `${sign}${formatValue(effect.valuePerRank, modifierLabel.format)} ${label}`;
}

function describeStat(stat, value) {
  const { label, isPercentage } = statLabels[stat];
  const displayedValue = isPercentage ? formatPercentage(value, 2) : formatNumber(value, 2);
  return `${label}: +${displayedValue}`;
}

function describeElementDamage(element) {
  return element.element === 'Physical' ? 'Dano Físico' : `Dano de ${element.name}`;
}

function describePassiveEffect(effect) {
  const value = (effect.baseValue ?? 0) + effect.valuePerRank;
  const element = elementById.get(effect.element);
  const describers = {
    ElementDamage: () => `${describeElementDamage(element)}: +${formatPercentage(value, 1)}`,
    EffectPower: () => `${element.effectName}: +${formatPercentage(value)}`,
    Shatter: () => `+${formatPercentage(value)} de dano contra eles`,
    EternalMinions: () => 'Invocações sem limite de tempo',
    Stat: () => describeStat(effect.stat, value),
  };
  const describe = describers[effect.kind];
  if (!describe) {
    throw new Error(`Efeito de passiva sem texto: ${effect.kind}`);
  }

  return describe();
}

function createUpgrade(augment, skill, transformation) {
  const isPath = Boolean(augment.transformation);
  return {
    name: augment.name,
    icon: registerIcon(augment.iconPath),
    effects: augment.effects
      .map((effect) => describeModifier(effect, skill, transformation, isPath))
      .filter((description) => description !== null),
  };
}

function createUpgradePath(branchAugments, skill) {
  const findTier = (tier) => branchAugments.filter((augment) => augment.tier === tier);
  const [path] = findTier(upgradeTiers.path);
  const [root] = findTier(upgradeTiers.root);
  return {
    ...createUpgrade(path, skill, path.transformation),
    description: path.description,
    root: createUpgrade(root, skill, path.transformation),
    tips: findTier(upgradeTiers.tip)
      .sort((first, second) => first.lane - second.lane)
      .map((tip) => createUpgrade(tip, skill, path.transformation)),
  };
}

function createUpgradePaths(skill) {
  const skillAugments = augments.filter((augment) => augment.skillId === skill.id);
  const branches = [...new Set(skillAugments.map((augment) => augment.branch))].sort();
  return branches.map((branch) =>
    createUpgradePath(
      skillAugments.filter((augment) => augment.branch === branch),
      skill,
    ),
  );
}

function describeCost(skill, resource) {
  if (skill.consumesResource) {
    return `Gasta toda a ${resource.name}, a partir de ${skill.resourceCost}`;
  }

  if (skill.resourceCost) {
    return `${skill.resourceCost} de ${resource.name}`;
  }

  return skill.manaCost ? `${skill.manaCost} de mana` : null;
}

function createActiveSkill(skill, resource) {
  const cost = describeCost(skill, resource);
  const cooldown = `${formatNumber(skill.cooldown, 1)} s de recarga`;
  return {
    color: `#${elementById.get(skill.element).colorHex}`,
    facts: [elementById.get(skill.element).name, cost, cooldown].filter(Boolean),
    effects: [],
    paths: createUpgradePaths(skill),
  };
}

function createPassiveSkill(passive) {
  return {
    color: null,
    facts: ['Passiva'],
    effects: passive.effects.map(describePassiveEffect),
    paths: [],
  };
}

function createTreeSkill(node, resource) {
  const activeSkill = skillById.get(node.id);
  const definition = activeSkill ?? passiveById.get(node.id);
  return {
    id: node.id,
    name: definition.name,
    description: definition.description,
    icon: registerIcon(definition.iconPath),
    column: node.column,
    row: node.row,
    requiredLevel: node.requiredLevel,
    requiredSkillId: node.requiredNodeId,
    ...(activeSkill ? createActiveSkill(activeSkill, resource) : createPassiveSkill(definition)),
  };
}

await Promise.all(
  [treeOutputDirectory, iconOutputDirectory].map((path) =>
    rm(path, { recursive: true, force: true }),
  ),
);
await Promise.all(
  [treeOutputDirectory, iconOutputDirectory].map((path) => mkdir(path, { recursive: true })),
);

const upgradeLevels = Object.fromEntries(
  Object.entries(upgradeTiers).map(([name, tier]) => [
    name,
    augmentTiers.find((augmentTier) => augmentTier.tier === tier).requiredLevels,
  ]),
);

for (const tree of trees) {
  const heroId = heroIdByTreeId[tree.id];
  if (!heroId) {
    throw new Error(`Árvore sem especialização no site: ${tree.id}`);
  }

  const heroTree = {
    upgradeLevels,
    skills: tree.nodes.map((node) => createTreeSkill(node, tree.resource)),
  };
  await writeFile(
    join(treeOutputDirectory, `${heroId}.json`),
    `${JSON.stringify(heroTree, null, 2)}\n`,
  );
}

await Promise.all(
  [...usedIconPaths].map((iconPath) =>
    copyFile(
      join(gameDirectory, iconPath.replace('res://', '')),
      join(iconOutputDirectory, basename(iconPath)),
    ),
  ),
);

console.log(`${trees.length} árvores e ${usedIconPaths.size} ícones importados.`);
