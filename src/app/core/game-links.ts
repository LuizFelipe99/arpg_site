const repositoryUrl = 'https://github.com/LuizFelipe99/arpg_project';
const latestDownloadUrl = `${repositoryUrl}/releases/latest/download`;

export const gameName = 'ARPG Base';
export const launcherFileName = 'ArpgLauncher.exe';
export const discordUsername = 'thoooger';
export const androidFileName = 'ARPG-Base.apk';

export const gameLinks = {
  windowsLauncher: `${latestDownloadUrl}/${launcherFileName}`,
  androidPackage: `${latestDownloadUrl}/${androidFileName}`,
  latestReleaseApi: 'https://api.github.com/repos/LuizFelipe99/arpg_project/releases/latest',
} as const;
