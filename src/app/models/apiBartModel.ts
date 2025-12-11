export interface BartResponse{
    results: BartResults[];
}

export interface BartResults{
    id: number;
    portrait_path?: string;
    gender: string;
    name: string;
}