import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { LoginScreen } from '../auth/screens/login';
interface IProps {
    // path: string;
}

export const LoginRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<LoginScreen />}>
            </Route>
            {/* <Route path="*" element={<ErrorPage />} /> */}
        </Routes>
    );
})