import { observer } from 'mobx-react';
import {
    Route, Routes, useLocation
} from "react-router-dom";
import { PublicLayout } from 'web-components';
import { DetailProductScreen } from './modules/store/screen/detail-product-screen';
import { ListDetailProductScreen } from './modules/store/screen/list-detail-product-screen';
import { StoreScreen } from './modules/store/screen/store-screen';

export const RouteApp = observer(() => {

    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route path='/' element={<StoreScreen />} />
                <Route path='/product' element={<DetailProductScreen />} />
                <Route path='/list_products' element={<ListDetailProductScreen />} />

            </Route>
        </Routes>
    );
})


const RequireAuth = observer(({ children }: { children: JSX.Element }) => {
    let location = useLocation();
    // if (!sessionStore.session) {
    //     return <Navigate to="/login" state={{ from: location }} replace />;
    // }
    return children;
})

