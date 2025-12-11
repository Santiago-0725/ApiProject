export interface RickResponse {
    results: RickResults[];
}

export interface RickResults {
    id: number;
    name: string;
    status: string;
    species: string;
    image: string;
}