
export interface IParamSource {
    id?: number;
    name?: string;
    description?: string;
    code?: string;
    logo?: string;
}

export interface IResponseSource {
    id?: number;
    name?: string;
    code?: string;
    description?: string;
    logo?: string;
    logo_image_id?: number;
    created_at?: string; // ISO 8601 date format
}