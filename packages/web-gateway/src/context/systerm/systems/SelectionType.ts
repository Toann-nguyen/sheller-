export interface SelectionType<T> {
    id: string | number;
    icon?: string;
    label: string;
    value: T;
}