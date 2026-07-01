import { observer } from 'mobx-react';
import {
    Navigate,
    Route, Routes
} from "react-router-dom";
import { PublicLayout } from 'web-components';
import { useStores } from 'web-gateway-store';
import { PagesLayout } from './components/layout/PagesLayout';
import { SystemSettingsLayout } from './components/layout/SystemSettingsLayout';
import { AuthRoute } from './modules/auth/routes';
import { HomeRoute } from './modules/home/routes';
import { PrivacyPolicyScreen } from './modules/home/screens/privacy-policy';
import { TermsOfUseScreen } from './modules/home/screens/term-of-use';
import { PagesRoute } from './modules/pages/routes';
import { ProductRoute } from './modules/product/routes';
import { RegisterScreen } from './modules/register/screens/register';
import { SolutionRoute } from './modules/solution/screen/routes';
import { SystemSettingsRoute } from './modules/system-settings/screens/routes';
import { TypeBusinessRoute } from './modules/type-business/routes';

export const RouteApp = observer(() => {

    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<HomeRoute />} />
                <Route path="/terms_of_use" element={<TermsOfUseScreen />} />
                <Route path="/privacy_policy" element={<PrivacyPolicyScreen />} />
                <Route path="register/*" element={
                    <SkipAuth>
                        <RegisterScreen />
                    </SkipAuth>
                } />
                <Route path="login/*" element={<AuthRoute />} />

                <Route path="select/*" element={
                    <RequireAuth>
                        <TypeBusinessRoute />
                    </RequireAuth>
                } />

                <Route path='product/*'
                    element={<ProductRoute />} />

                <Route path='solution/*' element={
                    <SolutionRoute />
                } />
            </Route>

            <Route path="/" element={<PagesLayout />}>
                <Route path='pages/*' element={
                    <RequireAuth1>
                        <PagesRoute />
                    </RequireAuth1>
                } />
            </Route>
            <Route path="/" element={<SystemSettingsLayout />}>
                <Route path='system/*' element={
                    <SystemSettingsRoute />
                } />
            </Route>
        </Routes>
    );
})


const RequireAuth = observer(({ children }: { children: JSX.Element }) => {
    const { sessionStore } = useStores();
    if (!sessionStore.users) {
        return <Navigate to="/register" />;
    };

    if (sessionStore.profile?.option_selected?.length! > 0) {
        return <Navigate to="/pages/setup" />;
    }

    return children;
});

const RequireAuth1 = observer(({ children }: { children: JSX.Element }) => {
    const { sessionStore } = useStores();
    if (!sessionStore.users) {
        return <Navigate to="/register" />;
    };

    if (!sessionStore.profile?.option_selected) {
        return <Navigate to="/pages/setup" />;
    }

    return children;
})

const SkipAuth = observer(({ children }: { children: JSX.Element }) => {
    const { sessionStore } = useStores();
    if (sessionStore.users) {
        return <Navigate to="/select/type_bussiness" />;
    };

    return children;
})
