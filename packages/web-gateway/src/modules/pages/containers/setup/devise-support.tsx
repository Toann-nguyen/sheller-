import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { FaArrowRight } from "react-icons/fa";
import { useListSetupContext } from "src/context/pages-setup/list-setup-context";
import { DeviseType } from "src/model/setup-model";
import { Colors } from "web-assets";
import { CheckBox, IconBase, Toast } from "web-components";
import { ICheckOrder, useStores } from "web-gateway-store";

export const DeviseSupportSetup = observer(() => {
    const [t,] = useTranslation("login");
    const { data } = useListSetupContext();
    const [active3, setActive3] = useState(false);
    const [click, setClick] = useState(false);
    const { sessionStore } = useStores();

    const onCheckDone = () => {
        let validate = data.listDevise?.filter(item => item.is_checked === true);
        if (validate?.length === 0) return Toast(t("error_suport_devices"), "error");
        if (sessionStore.check_order === ICheckOrder.DOMAIN_SUCCESS) {

            if (data.listDevise?.length! == 0) {
                Toast(t("error_devise"), "error");
            } else {
                setClick(true);
                sessionStore.check_order = ICheckOrder.DEVICE_SUCCESS
            }
        } else {
            Toast(t("error_connect_domain"), "info");
        }
    }


    return (
        <div className={classNames("w-full border rounded-md", { "border-[#058C52]": active3 })}>
            <button onClick={() => { setActive3(!active3) }} className="border-b w-full flex justify-between items-center px-1.5 py-3 md:py-5 md:px-3">
                <div className="space-x-2 flex">
                    {sessionStore.check_order >= ICheckOrder.DEVICE_SUCCESS ?
                        <IconBase icon="done-outline" color={Colors.green[400]} size={20} /> :
                        <IconBase icon="dot-outline" color={Colors.green[400]} size={20} />}
                    <span className={classNames("md:text-llg", { "line-through text-gray-500": sessionStore.check_order >= ICheckOrder.DEVICE_SUCCESS })}>{t("devise_support")}</span>
                </div>
                <IconBase className="w-[16px] md:w-[24px]" icon={active3 ? "arrowdown" : `arrowright`} color={Colors.gray[500]} />
            </button>
            <Collapse isOpened={active3}>
                <div className="max-md:px-3 md:px-7 flex flex-col relative">
                    <span className="pt-5 pb-3">{t("recomment_devise")}</span>
                    <div className="w-full flex flex-col space-y-2">
                        {data.listDevise?.length! > 0 && data.listDevise!.map((item, index) => {
                            return <ItemDevise item={item} key={index} />
                        })}
                        {!data.listDevise || data.listDevise?.length === 0 ? <div className=" lg:w-1/3 h-[300px] flex flex-col items-center">
                            <img src="/images/not-found.jpg" />
                            <span className=" text-gray-300 text-llg font-medium">{t("no_data")}</span>
                        </div> : null}
                    </div>
                    <button className="z-20 w-full overflow-hidden flex items-center justify-center relative border border-green-400 my-10 rounded-full text-green-400 bg-green-50 py-2 text-llg md:w-1/3">
                        <div onClick={() => {
                            onCheckDone();
                        }} className={classNames("duration-500 transition flex justify-center items-center absolute top-0 left-0 w-full bg-green-400 text-white py-2 text-llg rounded-full",
                            { "-translate-x-[88%] md:-translate-x-[80%] lg:-translate-x-[84%] xl:-translate-x-[88%]": !click },
                            { "translate-x-[0%]": click },
                        )}>
                            <span>{t("confirmed")}</span>
                            {!click && <FaArrowRight className="absolute right-3" />}
                        </div>
                        <span>{t("confirm")}</span>
                    </button>
                    <img src="/images/xp58c.png" className="absolute right-0 bottom-0 w-[400px] lg:w-[500px] object-contain" />
                </div>
            </Collapse>
        </div>
    );
});

interface IItemDevise {
    item: DeviseType;
}

const ItemDevise = observer(({ item }: IItemDevise) => {
    const [t,] = useTranslation("login");
    return (
        <div className="flex justify-between w-full lg:w-1/3">
            <CheckBox className="accent-green-400" label={item.name}
                checked={item.is_checked}
                onChange={() => { item.is_checked = !item.is_checked }}
            />
            <button className="text-blue-400">{t("reference")}</button>
        </div>
    )

})