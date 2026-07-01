import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { PriceListSocialHubScreen } from './price-list-social-hub';
import { SuportSocialHubScreen } from './suport-social-hub';
import { TabProductSocialHubScreen } from './tab-product-social-hub';


interface IProps {
    // path: string;
}

export const ProductSocialHubRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabProductSocialHubScreen />}></Route>
            <Route path='/price' element={<PriceListSocialHubScreen />}></Route>
            <Route path='/support' element={<SuportSocialHubScreen />}></Route>
        </Routes>
    );
})