import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { MarketingScreen } from './screens/marketing';
interface IProps {
    // path: string;
}

export const MarketingRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<MarketingScreen />}>
            </Route>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})