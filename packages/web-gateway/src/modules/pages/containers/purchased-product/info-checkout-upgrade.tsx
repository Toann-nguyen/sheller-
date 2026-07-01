import { Dropdown } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useBuyUpgradePackageContext } from "src/context/purchased/buy-upgrade-package-context";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
import { useStores } from "web-gateway-store";

export const InforCheckoutUpgrade = observer(({ }) => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate()
    const { id, idPack } = useParams();
    const { data, getVoucher } = useBuyUpgradePackageContext()
    const [selectVoucher, setSelectVoucher] = useState(false);
    const [coupon, setCoucon] = useState<string>();
    const { uiStore } = useStores();

    const items: any[] = [
        { key: 6, label: "6 tháng" },
        { key: 12, label: "12 tháng" },
        { key: 18, label: "18 tháng" },
        { key: 24, label: "24 tháng" },
    ]

    const selectKey = (key) => {
        data.duration = key
    }

    const onPayment = () => {
        if (data.total_money < 0) {
            Toast("Giá tiền nâng cấp phải cao hơn giá cũ ", "error")
        } else {
            navigate(`success`, {
                state: {
                    price: data.packaged.price_settings[0].price,
                    duration: data.duration,
                    total_money: data.total_money,
                    voucher: data.pricer_voucher,
                    vat: data.price_vat,
                    total_amount: data.total_money
                }
            }
            )
        }
        scrollTo(0, 0);
    }


    return <div className=" self-start flex flex-col bg-white rounded-sm border p-3 md:w-[449px] md:p-6">
        <span className=" text-lxl font-medium">{t("pack_data")}</span>
        <div className=" w-full mt-6 space-y-4 lg:space-y-5 ">
            <div className="text-gray-400 w-full flex justify-between">
                <span>{t("Gói cước cũ")}</span>
                <span>{"Ultimate"}</span>
            </div>
            <div className=" text-gray-400 w-full flex justify-between">
                <span> {t("Thời hạn cũ")}</span>
                <span>{5} {t("tháng")}</span>
            </div>
            <div className="text-gray-400 w-full flex justify-between">
                <span> {t("Giá cũ")}</span>
                <span>{Number(2000000).toLocaleString('en-US').replace(/,/g, '.')} {"VNĐ"}</span>
            </div>
            <div className="text-gray-400 w-full flex justify-between">
                <span> {t("Tổng tiền cũ")}</span>
                <span>{(Number(2000000) * Number(6)).toLocaleString('en-US').replace(/,/g, '.')} {"VNĐ"}/ {t("tháng")}</span>
            </div>
            <div className="w-full flex justify-between">
                <span>{t("pack_data")}</span>
                <span>{data.packaged && data.packaged.name}</span>
            </div>
            <div className="w-full flex justify-between">
                <span>{t("price")}</span>
                <span>{data.packaged && data.packaged.price_settings[0].price?.toLocaleString('en-US').replace(/,/g, '.')} VNĐ/ tháng</span>
            </div>
            <div className="w-full flex justify-between">
                <span className=" whitespace-nowrap">{t("duration")}</span>
                <div className="flex flex-col">
                    <Dropdown
                        key={data.duration}
                        trigger={["click"]}
                        menu={{
                            items,
                            selectable: true,
                            defaultSelectedKeys: [items[0].key],
                            onSelect: (selected) => {
                                selectKey(selected.key);
                            },
                        }}
                        placement="bottom" arrow >
                        <button className="text-end">
                            <span className="text-lmd font-medium">{data.duration ? items.filter(x => x.key == data.duration).map((item => item.label)) : items[0].label}</span>
                            <IconBase icon="arrowdown" size={"18px"} />
                        </button>
                    </Dropdown>
                    <span className=" text-lxs text-orange-400 text-end">Mua 2 năm chỉ còn ...  VNĐ/Tháng</span>
                </div>
            </div>

            <div className="w-full flex justify-between">
                <span> {t("money")}</span>
                <span>{data.total_money.toLocaleString('en-US').replace(/,/g, '.')} {"VNĐ"}</span>
            </div>
            <div className="w-full flex justify-between">
                <span>{t("tax_vat")}(10%)</span>
                <span>0 {"VNĐ"}</span>
            </div>
            <div className="w-full ">
                {!selectVoucher ? <span onClick={() => setSelectVoucher(true)}
                    className=" text-lxs cursor-pointer text-blue-400 border-b border-blue-400">{t("apply_voucher")}</span> :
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
                }
            </div>
            <div className=" w-full border-y py-5 flex justify-between">
                <span className="text-lxl font-medium">{t("total_monney")}</span>
                <div className=" flex flex-col">
                    <span className={classNames("text-end text-lxl font-medium", { " text-red-400": Number(2000000) < 0 })} >
                        {Number(2000000).toLocaleString('en-US').replace(/,/g, '.')} {"VNĐ"}
                    </span>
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