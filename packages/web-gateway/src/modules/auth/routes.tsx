import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { Companiescreen } from './screens/companies-screen';
import { Login1Screen } from './screens/login1-screen';
interface IProps {
    // path: string;
}

export const AuthRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            {/* <Route path='/' element={<LoginScreen />}>
            </Route> */}
            <Route path='/' element={<Login1Screen />}> </Route>
            <Route path='/companies' element={<Companiescreen />}> </Route>
            {/* <Route path="*" element={<ErrorPage />} /> */}
        </Routes>
    );
})
