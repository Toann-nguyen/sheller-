import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
export function Breadcrumb() {
    const [t, i18n, ready] = useTranslation('route_name')
    const location = useLocation();
    const navigate = useNavigate();
    let arrays = location.pathname.substring(1, location.pathname.length).split("/");
    const getPaths = (item) => {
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
        return path;
    }
    const onNavi = (item: string) => {
        let path = getPaths(item);
        navigate(path);
    }
    return (
        <div className="bg-blue-50 w-full h-[36px] flex items-center flex-none px-3">
            <div className="flex flex-row space-x-1 items-center">
                {arrays.map((item, index) =>
                    <a key={index}
                        href={getPaths(item)}
                        onClick={(e) => {
                            onNavi(item)
                            e.preventDefault()
                        }}>
                        <span className="text-md text-gray-900 hover:text-blue-600 hover:underline">{ready ? t(item) : ""} {index < arrays.length - 1 && "/"}</span>
                    </a>
                )}
            </div>
        </div >
    );
}
