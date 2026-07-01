import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductCenterRoute } from './screen/center/routes';
import { ProductPOSRoute } from './screen/pos/routes';
import { ProductSocialHubRoute } from './screen/social/routes';
import { ProductTelesaleRoute } from './screen/telesale/routes';
import { ProductUltimateRoute } from './screen/ultimate/routes';

interface IProps {
    // path: string;
}

export const ProductRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='pos/*' element={
                <ProductPOSRoute />
            } />
            <Route path='ultimate/*' element={
                <ProductUltimateRoute />
            } />
            <Route path='telesale/*' element={
                <ProductTelesaleRoute />
            } />

            <Route path='center/*' element={
                <ProductCenterRoute />
            } />

            <Route path='social/*' element={
                <ProductSocialHubRoute />
            } />

        </Routes>
    );
})