export interface GokuResponse{
    items: GokuResults[];
}

export interface GokuResults{
    id: number;
    image: string;
    name: string;
    gender: string;
}