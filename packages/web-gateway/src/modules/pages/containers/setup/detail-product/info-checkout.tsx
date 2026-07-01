import { Dropdown } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { FormartMoney } from "src/base/base-temp/formartMoney";
import { useBuyPackageContext } from "src/context/pages-setup/buy-package-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ICheckOrder, useStores } from "web-gateway-store";

export const InforCheckoutBuy = observer(({ }) => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate()
    const { id } = useParams();
    const { data, getVoucher, onCreactOrder } = useBuyPackageContext()
    const [selectVoucher, setSelectVoucher] = useState<boolean>(false);
    const [coupon, setCoucon] = useState<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { sessionStore } = useStores();

    const onPayment = async () => {
        let res = await onCreactOrder();
        if (res.Status) {
            navigate(`/pages/setup/${id}/success/${res.Data.data.id}`);
            sessionStore.check_order = ICheckOrder.ORDER_SUCCESS;
            sessionStore.getListsCompany();
            scrollTo(0, 0);
        }
    }

    const selectKey = (key) => {
        data.duration = key;
        forceUpdate()
    }


    return <div className=" self-start flex flex-col bg-white rounded-sm border p-3 md:w-[449px] md:p-6">
        <span className=" text-lxl font-medium">{t("pack_data")}</span>
        <div className=" w-full mt-6 space-y-4 lg:space-y-5 ">
            <div className="w-full flex justify-between">
                <span>{t("pack_data")}</span>
                <span>{data.name}</span>
            </div>
            <div className="w-full flex justify-between">
                <span>{t("price")}</span>
                <span>{Number(data.two_year_fee).toLocaleString('en-US').replace(/,/g, '.')} VNĐ/ {data.unit}</span>
            </div>
            <div className="w-full flex justify-between">
                <span className=" whitespace-nowrap">{t("duration")}</span>
                <div className="flex flex-col">
                    <Dropdown
                        key={data.duration}
                        trigger={["click"]}
                        menu={{
                            items: data.data_duration as any[],
                            selectable: true,
                            // defaultSelectedKeys: [data.data_duration?.[0]?.key!],
                            onSelect: (selected) => {
                                selectKey(selected.key);
                            },
                        }}
                        placement="bottom" arrow >
                        <button className="text-end">
                            <span className="text-lmd font-medium">{data.data_duration ? data.data_duration!.filter(x => x.key == data.duration).map((item => item.label)) : data.data_duration![0].label}</span>
                            <IconBase icon="arrowdown" size={"18px"} />
                        </button>
                    </Dropdown>

                    <span className=" text-lxs text-orange-400 text-end">{t("buy_two_year")} {FormartMoney(data.two_year_fee!)}  VNĐ/{data.unit}</span>
                </div>
            </div>
            <div className="w-full flex justify-between">
                <span> {t("money")}</span>
                <span>{FormartMoney(Number(data.data_duration?.find(x => x.key == data.duration)?.price!))} {"VNĐ"}</span>
            </div>
            {data?.taxed?.map((itemTax, index) =>
                <div key={index} className=" group2 w-full flex flex-row justify-between ">
                    <div className="flex flex-row items-center justify-end">
                        <span>{itemTax?.name} {itemTax.rate}%</span>
                    </div>
                    <div className=" flex flex-row">
                        <button className=" pl-2 w-10 group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible "
                            onClick={() => data.taxed = data.taxed!.filter(el => el != itemTax)}>
                            <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <div className=" flex justify-end">
                            <span className="line-clamp-1 truncate">
                                {FormartMoney(Math.round(itemTax?.rate! * ((data.data_duration?.find(x => x.key == data.duration)?.price) ?? 0) / 100))}
                            </span>
                        </div>
                    </div>
                </div>
            )}
            {data?.taxes?.map((itemTax, index) =>
                <div key={index} className=" group2 w-full flex flex-row justify-between ">
                    <div className="flex flex-row items-center justify-end">
                        <span>{itemTax?.name} {itemTax.rate}%</span>
                    </div>
                    <div className=" flex flex-row">
                        <button className=" pl-2 w-10 group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible "
                            onClick={() => data.taxed = data.taxed!.filter(el => el != itemTax)}>
                            <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <div className=" flex justify-end">
                            <span className="line-clamp-1 truncate">
                                {FormartMoney(Math.round(itemTax?.rate! * ((data.data_duration?.find(x => x.key == data.duration)?.price) ?? 0) / 100))}
                            </span>
                        </div>
                    </div>
                </div>
            )}
            {/* <div className="w-full flex justify-between">
                <div className=" flex flex-row items-center">
                    <SelectTaxesContainer
                        placeholder={t('enter_search_tax') || ''}
                        label={t('tax_label') || ''}
                        onSelect={(value) => data.taxed = [...data.taxed || [], value]}
                        excludeIds={data.taxed!.map(x => x.id!)}
                    />
                </div>
            </div> */}
            <div className="w-full ">
                {!selectVoucher ?
                    <span
                        onClick={() => setSelectVoucher(true)}
                        className=" text-lxs cursor-pointer text-blue-400 border-b border-blue-400">{t("apply_voucher")}</span> :
                    (data.coupon_code ?
                        <div className=" w-full flex flex-row justify-between items-center">
                            <span>Mã giảm giá: </span>
                            <span>-{data.pricer_voucher?.toString().replace(/\.00$/, '')} VNĐ</span>

                        </div> :
                        <div className=" w-full flex justify-between space-x-3 lg:space-x-5">
                            <input className={classNames("w-full caret-green-300 focus:border-green-300  outline-none p-2.5  text-md  border rounded-[4px]")}
                                placeholder={t("enter_voucher") || ""}
                                value={coupon}
                                onChange={(e) => setCoucon(e.target.value)}
                            />
                            <button
                                onClick={() => getVoucher(coupon!)}
                                className={classNames(" self-start rounded-full py-2 px-4  whitespace-nowrap  text-white",
                                    { "bg-blue-400": coupon },
                                    { "bg-gray-300": !coupon },
                                )} >{t("apply")}</button>
                        </div>
                    )

                }
            </div>
            <div className=" w-full border-y py-5 flex justify-between">
                <span className="text-lxl font-medium">{t("total_monney")}</span>
                <div className=" flex flex-col">
                    <span className="text-end text-lxl font-medium">{FormartMoney(data.totalAmount)} {"VNĐ"}</span>
                    <span className=" text-lxs text-orange-400">{t("accumulate")} 1.011.000 {"VNĐ"}</span>
                </div>
            </div>
            <button
                onClick={() => { onPayment() }}
                className=" w-full text-white bg-orange-400 hover:bg-orange-300 rounded-sm py-2.5 capitalize" >{t("payment")}</button>
            <div className=" items-center justify-center w-full flex space-x-1">
                <IconBase icon="shield-outline" size={20} color={Colors.green[400]} />
                <span> {t("safe_secure")}</span>
            </div>
            <div className="space-x-1 text-lxs text-gray-500" >
                <span> {t("description1")}</span>
                <span className=" text-blue-300 ">{t("rules")}</span>
                <span> {t("description2")}</span>
                <span className=" text-blue-300">{t("privacy_statement")}</span>
                <span> {t("description3")}</span>
            </div>
        </div>
    </div>
})