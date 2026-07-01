import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { InformationScreen } from './screens/information';
interface IProps {
    // path: string;
}

export const ProfileRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<InformationScreen />} />
            <Route path='/information' element={<InformationScreen />} />
            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})