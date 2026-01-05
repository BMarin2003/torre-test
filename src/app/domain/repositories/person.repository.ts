export interface Person {
  name: string;
  picture?: string;
  professionalHeadline?: string;
  locationName?: string;
  skills?: Skill[];
}

export interface Skill {
  name: string;
}
