import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
export function Breadcrumb() {
    const [t, i18n, ready] = useTranslation('route_name')
    const location = useLocation();
    const navigate = useNavigate();
    let arrays = location.pathname.substring(1, location.pathname.length).split("/").slice(1);

    const onNavi = (item: string) => {
        let path = "";
        for (let index = 0; index < arrays.length; index++) {
            const element = arrays[index];
            if (item === element) {
                path += element
                break;
            } else {
                path += element + "/"
            }
        }
        navigate(path);
    }
    return (
        <div className=" py-6 max-w-[1200px] w-full h-[36px] flex items-center flex-none ">
            <div className="flex flex-row space-x-1 items-center">
                {arrays.map((item, index) =>
                    <button key={index}
                    //  onClick={() => onNavi(item)}
                    >
                        <span className=" text-lxl ">{ready ? t(item) : ""} {index < arrays.length - 1 && ">"}</span>
                    </button>
                )}
            </div>
        </div>
    );
}
