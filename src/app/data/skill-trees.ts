import vikingTree from './skill-trees/viking.json';

export interface SkillUpgrade {
  readonly name: string;
  readonly icon: string;
  readonly effects: readonly string[];
}

export interface UpgradePath extends SkillUpgrade {
  readonly description: string;
  readonly root: SkillUpgrade;
  readonly tips: readonly SkillUpgrade[];
}

export interface TreeSkill {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly icon: string;
  readonly column: number;
  readonly row: number;
  readonly requiredLevel: number;
  readonly requiredSkillId: string | null;
  readonly color: string | null;
  readonly facts: readonly string[];
  readonly effects: readonly string[];
  readonly paths: readonly UpgradePath[];
}

export interface UpgradeLevels {
  readonly root: readonly number[];
  readonly path: readonly number[];
  readonly tip: readonly number[];
}

export interface SkillTree {
  readonly upgradeLevels: UpgradeLevels;
  readonly skills: readonly TreeSkill[];
}

export const initialSkillTree: SkillTree = vikingTree;

const skillTreeLoaders: Readonly<Record<string, () => Promise<{ default: SkillTree }>>> = {
  elementalista: () => import('./skill-trees/elementalista.json'),
  ceifador: () => import('./skill-trees/ceifador.json'),
  necromante: () => import('./skill-trees/necromante.json'),
  viking: () => Promise.resolve({ default: initialSkillTree }),
  guardiao: () => import('./skill-trees/guardiao.json'),
  duelista: () => import('./skill-trees/duelista.json'),
  saraivada: () => import('./skill-trees/saraivada.json'),
  peconha: () => import('./skill-trees/peconha.json'),
  atirador: () => import('./skill-trees/atirador.json'),
};

export async function loadSkillTree(heroId: string): Promise<SkillTree> {
  const treeModule = await skillTreeLoaders[heroId]();
  return treeModule.default;
}
