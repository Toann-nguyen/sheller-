import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { SettingsScreen } from './screens/settings';
interface IProps {
    // path: string;
}

export const SettingsRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<SettingsScreen />}>
            </Route>
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})