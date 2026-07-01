import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { PriceListPOSScreen } from './price-list-POS';
import { SuportPOSScreen } from './suport-POS';
import { TabsProductsPOSScreen } from './tab-product-POS';

interface IProps {
    // path: string;
}

export const ProductPOSRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/price' element={<PriceListPOSScreen />}></Route>
            <Route path='/support' element={<SuportPOSScreen />}></Route>
            <Route path='/' element={<TabsProductsPOSScreen />}></Route>
        </Routes>
    );
})