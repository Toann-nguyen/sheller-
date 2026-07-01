import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { ProductSolutionDigitalConvScreen } from './prod-solution-digital';
import { SuportSolutionDigitalCOnversition } from './suport-solution-digital';
import { TabSolutionDigitalConvertionScreen } from './tab-solution-digital-convertion';

interface IProps {
    // path: string;
}

export const SolutionDigitalConvertionRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<TabSolutionDigitalConvertionScreen />}></Route>
            <Route path='/support' element={<SuportSolutionDigitalCOnversition />}></Route>
            <Route path='/product' element={<ProductSolutionDigitalConvScreen />}></Route>
        </Routes>
    );
})