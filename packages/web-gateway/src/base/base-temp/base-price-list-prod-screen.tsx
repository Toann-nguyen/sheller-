import { PriceListProdModel } from "../../modules/home/components/model/price-list-model";
import { BasePriceListProduct } from "./base-price-list-prod";
import { TabProdContainer } from "./base-tab-prod";

interface IProps {
    route: string,
    title: string,
    data: PriceListProdModel[];
    description: string

}

export const BasePriceListScreen = ({ route, title, data, description }: IProps) => {

    return <>
        <TabProdContainer route={route} title={title} />
        <BasePriceListProduct data={data} header={title!} description={description} />
    </>

}