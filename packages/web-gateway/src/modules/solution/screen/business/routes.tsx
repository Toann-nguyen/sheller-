import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductSolutionBusniessScreen } from './prod-solution-business';
import { SuportSolutionBusinessScreen } from './suport-solution-business';
import { TabSolutionBusinessScreen } from './tab-solution-business';

interface IProps {
    // path: string;
}

export const SolutionBusinessRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabSolutionBusinessScreen />}></Route>
            <Route path='/support' element={<SuportSolutionBusinessScreen />}></Route>
            <Route path='/product' element={<ProductSolutionBusniessScreen />}></Route>
        </Routes>
    );
})