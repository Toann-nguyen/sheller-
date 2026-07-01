import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { PriceListCenterScreen } from './price-list-center';
import { SuportCenterScreen } from './suport-center';
import { TabsProductsCenterScreen } from './tab-product-center';


interface IProps {
    // path: string;
}

export const ProductCenterRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabsProductsCenterScreen />}></Route>
            <Route path='/price' element={<PriceListCenterScreen />}></Route>
            <Route path='/support' element={<SuportCenterScreen />}></Route>
        </Routes>
    );
})