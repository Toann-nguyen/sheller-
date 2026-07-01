import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { PriceListUltimateScreen } from './price-list-ultimate';
import { SuportUltimateScreen } from './suport-ultimate';
import { TabsProductsUltimateScreen } from './tab-product-ultimate';


interface IProps {
    // path: string;
}

export const ProductUltimateRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabsProductsUltimateScreen />}></Route>
            <Route path='/price' element={<PriceListUltimateScreen />}></Route>
            <Route path='/support' element={<SuportUltimateScreen />}></Route>
        </Routes>
    );
})