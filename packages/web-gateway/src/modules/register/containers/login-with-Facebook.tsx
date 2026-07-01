import { ReactFacebookLoginInfo } from 'react-facebook-login';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

const FacebookButton = () => {
    const [t,] = useTranslation("login")
    const responseFacebook = (response: ReactFacebookLoginInfo) => {
        // Xử lý phản hồi khi người dùng đăng nhập thành công
        console.log(response);
    };
    return (
        <button className=' relative w-full max-w-[373px] bg-[#1E54B7] h-[44px] rounded'>
            <div className=' bg-white absolute self-start top-0 py-[9px] px-[9px] rounded border border-[#1E54B7]'>
                <IconBase icon="facebook-1-11" color={Colors.blue[500]} />
            </div>
            <span>{t("continue_with_facebook")}</span>
            {/* <FacebookLogin
                style={{ backgroundColor: '#1E54B7', color: '#fff' , }}
                appId="YOUR_FACEBOOK_APP_ID"
                autoLoad={false}
                fields="name,email,picture"
                callback={responseFacebook}
                icon="fa-facebook"
                className=" bg-magenta-500"
                textButton={<span className=" text-2lmd capitalize"> Đăng nhập bằng Facebook</span>} /> */}

        </button>

    );
};

export default FacebookButton;
