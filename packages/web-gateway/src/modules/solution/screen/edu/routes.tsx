import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductSolutionOveviewScreen } from './product-solution-edu-oveview';
import { SuportSolutionEduOverview } from './suport-solution-edu-oveview';
import { TabSolutionEduViewScreen } from './tab-solution-eduview';

interface IProps {
    // path: string;
}

export const SolutionEduOverviewRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabSolutionEduViewScreen />}></Route>
            <Route path='/product' element={<ProductSolutionOveviewScreen />}></Route>
            <Route path='/support' element={<SuportSolutionEduOverview />}></Route>
        </Routes>
    );
})