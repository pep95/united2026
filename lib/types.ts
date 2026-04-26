export interface Team {
  name: string;
  code: string;
  flag: string;
  confederation: string;
}

export interface Group {
  id: string;
  teams: Team[];
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  capacity: number;
  lat: number;
  lng: number;
  surface: string;
  isFinalVenue: boolean;
  matches: number;
  description: string;
}

export interface City {
  id: string;
  name: string;
  country: string;
  flag: string;
  timezone: string;
  airports: string[];
  stadium: string;
  stadiumId: string;
  intro: string;
  highlights: string[];
  neighborhoods: string[];
  tips: string[];
}

export interface Match {
  id: number;
  stage: string;
  group: string | null;
  matchday: number | null;
  date: string;
  time: string;
  home: string;
  homecode: string;
  away: string;
  awaycode: string;
  venue: string;
  city: string;
  country: string;
}
