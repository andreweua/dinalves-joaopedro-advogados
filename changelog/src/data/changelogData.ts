import { Release } from '../types/changelog';
import rawReleases from './changelog.json';

export const changelogData: Release[] = rawReleases as Release[];
