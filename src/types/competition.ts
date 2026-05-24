export interface Competition {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  country: string;
  season: string;
  type: 'LEAGUE' | 'CUP' | 'INTERNATIONAL';
  currentStage?: string;
}
