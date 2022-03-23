export class MenuNode {
  name: string;
  route: string;
  sidebar: string;
  icon: string;
  children?: MenuNode[] = [];
  active: boolean;
  ext: boolean;
  project: string;
  areas: string[];
  tag? : string = ''
  tagLevel? : string = 'info'
}
export interface FlatNode {
  expandable: boolean;
  name: string;
  level: number;
}
