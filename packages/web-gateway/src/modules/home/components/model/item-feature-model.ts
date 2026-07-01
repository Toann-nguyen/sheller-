export interface ItemFeatureModel {
    id: number,
    title: string,
    color_hover: string,
    info: InfoType []

}
export class InfoType {
    id!: number
    desc!: string
    icon !: string
    color: any
}
