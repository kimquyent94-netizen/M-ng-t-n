import { AppData } from '../types';
import { INITIAL_DATA } from '../data/initialData';

/**
 * Pure safe validator for AppData.
 * CRITICAL RULE: NEVER inject mock, dummy, or fallback characters/OW/gallery/feedbacks
 * into existing user data. The user's array and modifications MUST be 100% preserved.
 */
export function mergeAppData(primary: any, fallback: AppData = INITIAL_DATA): AppData {
  if (!primary || typeof primary !== 'object') {
    return fallback;
  }

  // 1. Profile: preserve all user fields
  const profile = {
    ...fallback.profile,
    ...(primary.profile || {}),
  };

  // 2. Characters: STRICTLY keep user's characters array as is (do not re-inject deleted/sample items)
  const characters = Array.isArray(primary.characters)
    ? primary.characters
    : fallback.characters;

  // 3. Open Worlds: STRICTLY keep user's openWorlds array as is
  const openWorlds = Array.isArray(primary.openWorlds)
    ? primary.openWorlds
    : fallback.openWorlds;

  // 4. Gallery: STRICTLY keep user's gallery array as is
  const gallery = Array.isArray(primary.gallery)
    ? primary.gallery
    : fallback.gallery;

  // 5. Projects: STRICTLY keep user's projects array as is
  const projects = Array.isArray(primary.projects)
    ? primary.projects
    : fallback.projects;

  // 6. Feedbacks: STRICTLY keep user's feedbacks array as is
  const feedbacks = Array.isArray(primary.feedbacks)
    ? primary.feedbacks
    : fallback.feedbacks;

  // 7. Commission: keep user's commission config as is
  const commission = primary.commission && typeof primary.commission === 'object'
    ? {
        ...fallback.commission,
        ...primary.commission,
        packages: Array.isArray(primary.commission.packages)
          ? primary.commission.packages
          : fallback.commission.packages,
      }
    : fallback.commission;


  // 8. Passports: keep user's passport records as is
  const passports = primary.passports && typeof primary.passports === 'object'
    ? primary.passports
    : (fallback.passports || {});

  return {
    profile,
    characters,
    openWorlds,
    gallery,
    projects,
    feedbacks,
    commission,
    passports,
  };
}

