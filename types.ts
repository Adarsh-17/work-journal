export type WorkType = 'task' | 'test' | 'bug';

export interface WorkItem {
  type: WorkType;
  description: string;
}

export interface Feature {
  id: string;           // unique identifier for the feature
  title: string;        // feature header
  link?: string;        // direct link to the feature
  items: WorkItem[];    // tasks / tests / bugs under this feature
}

export type CodeKind = 'component' | 'helper' | 'hook';

export interface ReusableCode {
  kind: CodeKind;
  name: string;
  notes?: string;
}

export interface ProductionBug {
  description: string;
  impact: string;
  link?: string;
}

export interface JournalEntry {
  features: Feature[];              
  reusableCode: ReusableCode[];     
  productionBugs: ProductionBug[];  
  highlight: string;                
  review: string;                   
}