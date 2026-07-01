
import { observer } from 'mobx-react';
import { useStores } from 'web-gateway-store';

export const LoginScreen = observer(() => {
    const { sessionStore } = useStores();
    return (
        <div className='w-full overflow-hidden'>
            {/* <LoginHeader />
            {sessionStore.companys.length > 0 ?
                <AfterLogin />
                :
                <LoginContent />
            }
            <LoginFooter /> */}
        </div>
    );
});
