export interface PriceListProdModel {
    id?: number,
    header: string,
    price_real: number,
    price_sale: number,
    use_max?: string,
    info : InfoDetail []

};

interface InfoDetail {
    id: number,
    title: string,
    check: DataCheckType[]
};

interface DataCheckType {
    id: number
    description: string
}