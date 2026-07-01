import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { NotificationScreen } from './screens/notification';
interface IProps {
    // path: string;
}

export const NotificationRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/notification')
    }, [location])
    return (
        <Routes>
            <Route path='*' element={<NotificationScreen />} />
            {/* <Route path='*' element={<ErrorPage404 />} /> */}
        </Routes>
    );
});
