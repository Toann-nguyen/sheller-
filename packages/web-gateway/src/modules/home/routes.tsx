import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { HomePublicScreen } from './screens/home-public';
interface IProps {
    // path: string;
}

export const HomeRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='/' element={<HomePublicScreen />}></Route>

        </Routes>
    );
})