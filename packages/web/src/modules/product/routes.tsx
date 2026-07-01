import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { CategoryScreen } from './screens/category';
import { ManageGauranteeScreen } from './screens/manage-gaurantee';
import { ManageTaxScreen } from './screens/manage-tax';
import { ManageUnitScreen } from './screens/manage-units';
import { ManageVendorScreen } from './screens/manage_vendor';
import { PrintBarcodeProductsScreen } from './screens/print-barcode-products';
import { ProductScreen } from './screens/product';
import { ProductDetail } from './screens/product-detail';
import { SettingPriceScreen } from './screens/setting-price';
interface IProps {
    // path: string;
}

export const ProductRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/product/product_list')
    }, [location])
    return (
        <Routes>
            <Route path='setting_price' element={<SettingPriceScreen />}></Route>
            <Route path="print_barcode_product" element={<PrintBarcodeProductsScreen />}></Route>
            <Route path='product_list'>
                <Route index element={<ProductScreen />} />
                <Route path=':id' element={<ProductDetail />} />
            </Route>
            <Route path='product_category' element={<CategoryScreen />}></Route>
            <Route path="manage_units" element={<ManageUnitScreen />}></Route>
            <Route path="manage_gaurantee" element={<ManageGauranteeScreen />}></Route>
            <Route path="manage_tax" element={<ManageTaxScreen />}></Route>
            <Route path="manage_vendor" element={<ManageVendorScreen />}></Route>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})