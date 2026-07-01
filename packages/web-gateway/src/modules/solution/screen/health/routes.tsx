import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductSolutionHealthScreen } from './prod-solution-health';
import { SuportSolutionHealthFacilities } from './suport-solution-health-facilities';
import { TabSolutionHealthFacilitiesScreen } from './tab-solution-health-faccilities';

interface IProps {
    // path: string;
}

export const SolutionHealthFacRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabSolutionHealthFacilitiesScreen />} />
            <Route path='/support' element={<SuportSolutionHealthFacilities />}></Route>
            <Route path='/product' element={<ProductSolutionHealthScreen />}></Route>
        </Routes>
    );
})