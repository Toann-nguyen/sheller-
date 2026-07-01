import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { ImageView } from "src/base/base-temp/ImageView";
import { useListCompanyContext } from "src/context/company/list-company-context";
import { CompanyModel } from "src/model/company-model";
import { ButtonBase, IconBase } from "web-components";
import { ICheckOrder, useStores } from "web-gateway-store";
import "./style.css";
interface IProps {
    onCloseModal: (value: boolean) => void;
}


export const AllCompanyModal = observer(({ onCloseModal }: IProps) => {
    const [t,] = useTranslation("login");
    const { sessionStore } = useStores();
    const { listCompany, isLoading } = useListCompanyContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onSelectedItem = (itemCOmpany: CompanyModel) => {

        sessionStore.profile!.company = itemCOmpany;
        if (itemCOmpany.orders?.length! > 0) {
            sessionStore.order_success = itemCOmpany.orders![0];
            sessionStore.check_order = ICheckOrder.ORDER_SUCCESS;
            if (itemCOmpany.orders![0].tenant) {
                sessionStore.check_order = ICheckOrder.DOMAIN_SUCCESS
                sessionStore.domain_name = itemCOmpany.orders![0].tenant.domain ? itemCOmpany.orders![0].tenant.domain.domain : undefined
            } else {
                sessionStore.check_order = ICheckOrder.ORDER_SUCCESS
                sessionStore.domain_name = undefined
            }
        } else {
            sessionStore.check_order = ICheckOrder.ORDER_FAIL;
            sessionStore.order_success = undefined;
        }
        window.location.reload();
        scrollTo(0, 0);
        forceUpdate();
        onCloseModal(false);
    }

    return (
        <div className="w-full h-[545px] relative">
            <div className=" flex flex-row justify-between py-5 px-6 border-b">
                <span className=" font-medium text-llg">{t("all_system")}</span>
                <button
                    onClick={() => onCloseModal(false)}
                    className=" ">
                    <IconBase icon="close-outline" size={"20px"} color={"currentColor"} />
                </button>
            </div>
            <div className=" p-4">
                {!isLoading && listCompany?.map(item =>
                    <ItemCompany onSelectedItem={onSelectedItem} item={item} key={Math.random()} />
                )}
                {
                    isLoading && 
                    <div className=" h-[300px]  w-full flex flex-col items-center justify-center">
                        <Spin indicator={<LoadingOutlined style={{ fontSize: 20 }} spin />} />
                    </div>
                }

                {!isLoading && listCompany?.length === 0 &&
                    <div className=" h-[300px]  w-full flex flex-col items-center justify-center">
                        <span className=' pt-5 text-gray-500 '>  {t("no_data")}</span>
                    </div>
                }
            </div>
            <div className=" absolute bottom-0 right-0 px-6 py-5 border-t w-full flex flex-row justify-end space-x-1">
                <ButtonBase
                    onClick={() => onCloseModal(false)}
                    iconLeft="close-outline"
                    size="xs"
                    template="ActionOrange"
                    label={t("close")!} />
            </div>
        </div>
    )
})


interface IItemCompany {
    item: CompanyModel;
    onSelectedItem: (item: CompanyModel) => void;
}

const ItemCompany = observer(({ item, onSelectedItem }: IItemCompany) => {
    const [t,] = useTranslation("login");
    const { sessionStore } = useStores();


    return (
        <button
            onClick={() => onSelectedItem(item)}
            className={classNames("text-start w-full hover:bg-green-50 p-3 flex flex-row justify-between",
                { "bg-green-50": sessionStore.profile?.company.id === item.id }
            )}>
            <div className=" flex flex-row space-x-3  ">
                {/* <ImageView id={1230} className=" w-[102px] h-[42px] object-cover" /> */}
                <div className=" flex flex-col">
                    <span className=" font-medium text-md">{item.name}</span>
                    <span className=" text-gray-500"> {item.address}</span>
                </div>
            </div>
            <div className="flex flex-row space-x-5 items-center ">
                {item.orders?.length! > 0 &&
                    <div className=" flex w-[91px] h-[36px] bg-white items-center space-x-2 p-1">
                        {item.orders![0].products![0].package?.image_ids![0] ?
                            <ImageView id={item.orders![0].products![0].package?.image_ids![0]}
                                className=" w-[24px] h-[24px] object-cover"
                            /> :
                            <img src="/images/no-data.png" alt="img" className=" w-[24px] h-[24px] object-cover" />}
                        <span>{item.orders![0].products![0].package && item.orders![0].products![0].package.name} </span>
                    </div>}
                <div className=" w-[20px]">
                    {sessionStore.profile?.company.id === item.id && <IconBase icon="done-outline" size={"16px"} />}
                </div>
            </div>
        </button>
    )
})