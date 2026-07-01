
import classNames from "classnames";
import { ContactModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: ContactModel;
    onNavigation?: (item) => void;
}
export const NotifyItem = observer(({ item, onNavigation }: IProps) => {
    const [t] = useTranslation("notification");
    const onAction = () => {

    }
    return (
        <button
            onClick={onAction}
            className={classNames("w-full px-3 min-h-[80px] items-center flex flex-row space-x-3 ")}>
            {item.avatar ?
                <img src={item.avatar} className="w-[58px] h-[58px] rounded-full border flex-none" />
                :
                <div className="relative w-[58px] h-[58px] flex-none">
                    <div className="w-[58px] h-[58px] rounded-full border bg-white flex-none justify-center items-center flex">
                        <span className="font-medium text-lxl">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                    </div>
                    <div className="absolute bottom-0 right-0 bg-white h-4 w-4 rounded-full flex justify-center items-center flex-none">
                        <IconBase icon="mail-outline" size={14} color={Colors.green[600]} />
                    </div>
                </div>
            }
            <div className="flex flex-col w-full space-y-1">
                1111
            </div>
        </button>
    );
})