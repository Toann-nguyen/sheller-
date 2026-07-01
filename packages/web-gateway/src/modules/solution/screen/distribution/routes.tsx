import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductSolutionDistristScreen } from './product-solution-distrist';
import { SuportSolutionDistribution } from './suport-solution-distribution';
import { TabSolutionDistributionScreen } from './tab-solution-distribution';


interface IProps {
    // path: string;
}

export const SolutionDistributionRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabSolutionDistributionScreen />}></Route>
            <Route path='/product' element={<ProductSolutionDistristScreen />}></Route>
            <Route path='/support' element={<SuportSolutionDistribution />}></Route>
        </Routes>
    );
})