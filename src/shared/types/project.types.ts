export type BlockType = "lyrics" | "tabature";

export interface BlockInterface{
    id: number;
    type: BlockType;
    body: BlockBodyInterface[];
}

export interface BlockBodyInterface{
    id: number;
    content: string | number;
}

export interface ProjectInterface{
    id: number;
    name: string;
    blocks: BlockInterface[];
}