export class Category {
    id?: number;
    name?: string;
    description?: string;
    logo?: string;
    image_ids?: number[];
    parent_id?: number;
    level?: string;
    path?: string;
    position?: number;
    is_active?: number;
    children?: Category[]
}