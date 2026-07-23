export interface ToolCall{id:string;tool:string;args:Record<string,unknown>;dependsOn?:string[];}
export interface BatchRequest{calls:ToolCall[];}
export interface BatchStats{total:number;succeeded:number;failed:number;skipped:number;waves:number;}
export interface BatchResult{results:Record<string,unknown>;errors:{id:string;error:string}[];stats:BatchStats;allPassed:boolean;}