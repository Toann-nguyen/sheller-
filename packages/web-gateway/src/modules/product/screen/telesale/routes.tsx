import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { PriceListTelesaleScreen } from './price-list-telesale';
import { SuportProdTelesale } from './suport-telesale';
import { TabsProductsTelesaleScreen } from './tab-product-telesale';


interface IProps {
    // path: string;
}

export const ProductTelesaleRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabsProductsTelesaleScreen />}></Route>
            <Route path='/support' element={<SuportProdTelesale />}></Route>
            <Route path='/price' element={<PriceListTelesaleScreen />}></Route>
        </Routes>
    );
})