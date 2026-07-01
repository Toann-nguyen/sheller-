import { observer } from 'mobx-react';
import { Route, Routes } from 'react-router-dom';
import { MultiCartScreen } from './screens/multi-cart';
interface IProps {
    // path: string;
}

export const CartRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/multicart' element={<MultiCartScreen />}></Route>
        </Routes>
    );
});
