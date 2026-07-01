import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { SolutionBusinessRoute } from './business/routes';
import { SolutionDigitalConvertionRoute } from './digital/routes';
import { SolutionDistributionRoute } from './distribution/routes';
import { SolutionEduOverviewRoute } from './edu/routes';
import { SolutionHealthFacRoute } from './health/routes';

interface IProps {
    // path: string;
}

export const SolutionRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='health/*' element={
                <SolutionHealthFacRoute />
            } />

            <Route path='edu/*' element={
                <SolutionEduOverviewRoute />
            } />

            <Route path='digital/*' element={
                <SolutionDigitalConvertionRoute />
            } />

            <Route path='business/*' element={
                <SolutionBusinessRoute />
            } />

            <Route path='distribution/*' element={
                <SolutionDistributionRoute />
            } />
        </Routes>
    );
})