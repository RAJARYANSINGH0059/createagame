export type Action='NOW'|'BATCH'|'MUTE';
export type Signal={id:string;sender:string;message:string;detail:string;action:Action;urgent:boolean;why:string};
export type Scenario={id:string;title:string;subtitle:string;task:string;target:number;time:number;signals:Signal[]};
