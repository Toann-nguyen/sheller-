export interface ContentModel {
    id: number,
    image: string,
    label: string,
    content?: string
    description: DescriptionType[],
    card?: CardType,
}
interface DescriptionType {
    id: number;
    label: string,
    desc?: string,
    icon?: string
}

interface CardType {
    label: string
    desc: string
}