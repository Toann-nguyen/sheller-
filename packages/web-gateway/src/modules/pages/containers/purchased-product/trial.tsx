import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useDetailProductContext } from "src/context/pages-setup/detail-product-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const TrialProduct = observer(() => {
    const [t,] = useTranslation("login");
    const { data } = useDetailProductContext();

    const onHandle = () => {
        // navigate(`/pages/setup`);
        window.scrollTo(0, 0)
    }
    const DataTrial = data.product_groups && data.product_groups.find(item => item.trial == 1);
    console.log(DataTrial);

    return (<>
        {DataTrial && <div className=" w-full flex bg-white rounded-[4px] pt-5 md:pt-0 md:p-5 justify-center">
            <div className="flex border  w-full max-lg:max-w-[573px] rounded-[6px] border-gray-400 flex-col p-4 lg:flex-row md:p-5">
                <div className=" w-full flex flex-col  lg:w-1/3">
                    <span className=" font-medium bg-green-50 p-2.5 border-b-2 border-green-400 text-llg md:text-xl "> {DataTrial?.name}</span>
                    <span className=" p-2.5 font-medium text-2xl ">{DataTrial?.monthy_fee} <span className="text-lxl font-normal">VNĐ</span></span>
                    <span className="pl-2.5">{t("quantity_use_max")} {DataTrial?.minium_seat || 0} {t("people")}</span>
                    <div className="  items-end space-x-1">
                        <span className=" text-orange-400 font-medium text-lxl md:text-xl"> {DataTrial?.date_trial} {t("date")} </span>
                        <span className=" text-gray-500">{t("experience_product")}</span>
                        <span className=" lowercase font-medium  text-lxl md:text-xl">{t("free")}</span> </div>
                    <button
                        onClick={() => { onHandle() }}
                        className={classNames(" mt-4 rounded-sm text-green-400 border border-green-400 hover:bg-green-400 hover:text-white  w-full py-[10px]  font-medium text-llg md:text-xl",
                        )} >
                        {t("start_now")}
                    </button>
                </div>
                <div className=" pt-5 flex  w-full  flex-wrap lg:w-2/3 lg:ml-[59px] gap-5">
                    {DataTrial!.infomation && DataTrial!.infomation!.map(item =>
                        <div key={Math.random()} className=" flex flex-col">
                            <span className=" text-llg font-medium">{item.title} </span>
                            <div className=" space-y-4 mt-5">
                                {item.value!.map(temp =>
                                    <div key={Math.random()}
                                        className="flex space-x-2 ">
                                        <IconBase icon="done-outline" size={"18px"} color={Colors.gray[500]} />
                                        <span className=" whitespace-nowrap">{temp}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>}
    </>
    )
})