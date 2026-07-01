import { Dropdown, Modal } from "antd";
import { CompanyDetailContactPointModel, UserCare } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
const { confirm } = Modal

interface IProps {
    data?: any;
    datas?: CompanyDetailContactPointModel[] | UserCare[] | [];
    title: string;
    multi: boolean;
    color: any;
}
export const DropdownAvatarCompanies = ({ data, datas, title, multi, color }: IProps) => {
    const [isOpenMulticart, setOpenMultiCart] = useState(false);

    return <Dropdown
        trigger={["hover"]}
        open={isOpenMulticart}
        onOpenChange={(value) => setOpenMultiCart(value)}
        dropdownRender={()=><ContentDropDown data={data} datas={datas} title={title} multi={multi} color={color} />}
        arrow
    >
        {multi ? <div className="w-6 h-6 flex-none rounded-full flex items-center justify-center text-white bg-gray-500 cursor-pointer">+{datas?.length} </div>
            :
            <div style={{backgroundColor: color}} className={`w-6 h-6 flex-none rounded-full flex items-center justify-center text-white bg-[${color}] cursor-pointer`}>{data?.name?.charAt(0)?.toUpperCase() || data?.fullname?.charAt(0)?.toUpperCase()} </div>
        }

    </Dropdown>
}

const ContentDropDown = observer(({ data , datas, title, multi, color }) => {
    const { t, } = useTranslation("company", { keyPrefix: "list" });


    return <>
        {
            !multi ?
                <div className="flex flex-col p-3 min-w-[200px] h-[158px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded">
                    <div className="">
                        <span className="text-lmd font-medium">{title}</span>
                    </div>
                    <div className="flex-none rounded-full flex items-center justify-center text-white my-3">
                        <span  style={{backgroundColor: color}}  className={`h-[60px] w-[60px] bg-[${color}] cursor-pointer rounded-full flex items-center justify-center text-[36px] leading-[44px] font-medium`}>
                            {data?.name?.charAt(0)?.toUpperCase() || data?.fullname?.charAt(0)?.toUpperCase()}
                        </span>
                    </div>
                    <div>
                        <div className="flex flex-col gap-1">
                            <span className="text-lmd">{data?.name || data?.fullname}</span>
                            <div className="flex items-center gap-1">
                                <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                                <span className="text-lxs text-gray-700">{data?.email}</span>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <div className="flex flex-col min-w-[200px] h-auto border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded">
                    <div className="px-3 pt-3">
                        <span className="text-lmd font-medium">{title}</span>
                    </div>
                    <div className="px-3 overflow-y-auto">

                        {datas?.map((item, index) => {
                            return (
                                <div className="flex-none rounded-full flex items-center gap-2 my-3">
                                    <span  style={{backgroundColor: color}}  className={`h-[34px] w-[34px] bg-[${color}] text-white cursor-pointer rounded-full flex items-center justify-center text-[20px] leading-[28px] font-medium`}>
                                        {item?.name?.charAt(0)?.toUpperCase() || item?.fullname?.charAt(0)?.toUpperCase()}
                                    </span>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-lmd">{item?.name || item?.fullname}</span>
                                        <div className="flex items-center gap-1">
                                            <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                                            <span className="text-lxs text-gray-700">{item?.email}</span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
        }
    </>
})
