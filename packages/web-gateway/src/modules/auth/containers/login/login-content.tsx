import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { BeforeLogin } from "./before-login";

export const LoginContent = () => {
    const token = false

    return (
        <div className="w-full">
            <BeforeLogin />
        </div>
    )
}