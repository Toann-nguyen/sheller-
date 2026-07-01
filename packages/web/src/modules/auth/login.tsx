import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BeforeLogin } from './containers/before-login';

export const LoginScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('route_name')
    useEffect(() => {
        if (!ready) return;
        let arrays = location.pathname.substring(1, location.pathname.length).split("/")
        let str = arrays.map(x => t(x)).join(" - ");
        if (str === "") {
            str = t('dashboard')
        }
        document.title = "InFinitLab" + " | " + str;
    }, [location, ready]);
    return (
        <div className='w-full h-screen overflow-auto'>
            {/* <LoginHeader /> */}
            <BeforeLogin />
            {/* <LoginFooter /> */}
        </div>
    );
});
