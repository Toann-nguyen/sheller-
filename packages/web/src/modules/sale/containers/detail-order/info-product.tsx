import { Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
import UpdateProductModal from "./update-product-order-modal/update-product";

export const InfoProduct = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: "order_detail" });
    const { data, loading } = useProcessingDetailOrderV3Context();
    const [isUpdate, setIsUpdate] = useState<boolean>(false)
    let totalTax = data?.sales_order_items?.map(x => x.tax_amount).reduce((a, b) => Number(a) + Number(b), 0);
    let totalDiscount = data?.sales_order_items?.map(x => x.discount).reduce((a, b) => Number(a) + Number(b), 0);

    return <div className="w-full rounded border border-gray-100">
        <div className=" flex flex-row justify-between items-center">
            <div className="h-[44px] px-3 flex flex-row items-center space-x-2 text-gray-900">
                <IconBase icon="bill-outline" size={20} />
                <span className=" text-llg font-medium">{t("info_product")}</span>
            </div>
            {/* {data?.sale_approval_state !== SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED &&
                <button
                    onClick={() => setIsUpdate(true)}
                    className=" text-blue-400">{t("change")}</button>} */}
        </div>
        <div className="h-10 font-medium flex flex-row items-center w-full bg-gray-50 px-3 ">
            <span className=" w-1/2">{t("product")}</span>
            <span className=" w-1/6 text-center">{t("unit")}</span>
            <span className=" w-1/6 text-center">{t("quantity")}</span>
            <span className=" w-1/6 text-end">{t("unit_price")}</span>
            <span className=" w-1/6 text-end">{t("amount")}</span>
        </div>

        {data?.sales_order_items && data?.sales_order_items?.map((item, index) =>
            <div key={index} className="items-center flex flex-col w-full  px-3 pt-3 text-gray-700">
                <div className="w-full flex items-center">
                    <div className="w-1/2 flex flex-row gap-x-2">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="object-contain w-[60px] h-[60px]" />
                            :
                            <div className="w-[126px] h-[70px] flex justify-center items-center flex-none">
                                <img src={"/images/logo.png"} />
                            </div>
                        }
                        <div className="flex flex-col gap-y-1 text-lmd text-gray-700">
                            <span className="font-medium line-clamp-1 text-gray-900">{item.name}</span>
                            <span className="text-lxs">{t("sku")}: {item.sku}</span>
                            <span className="text-lxs">{t("barcode")}: {item.barcode}</span>
                        </div>
                    </div>
                    <div className="w-1/6 text-center flex flex-col">
                        {item!.quantity!.map(unit => <span key={Math.random()}>{unit.counting_unit_name}</span>)}
                    </div>
                    <div className="w-1/6 text-center flex flex-col">
                        {item!.quantity!.map(unit => <span key={Math.random()}>{unit.qty_ordered}</span>)}
                    </div>
                    <div className="w-1/6 text-end flex flex-col">
                        {item!.quantity!.map(qty => <span key={Math.random()}>{currencyFormat(qty.price)}  {CURRENCY_MONEY.VND}</span>)}
                    </div>
                    <div className="w-1/6 text-end flex flex-col">
                        {item!.quantity!.map(qty =>
                            <span key={Math.random()}>
                                {currencyFormat(Number(qty.price) * Number(qty.qty_ordered))} {CURRENCY_MONEY.VND}
                            </span>)}
                    </div>
                </div>
                <div className="w-full py-3 border-b-[2px] border-dashed border-gray-100n">
                    <div className="w-full flex items-center justify-between">
                        <span>{t('tax_vat')}:</span>
                        <span>{currencyFormat(item.tax_amount || 0)} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="w-full flex items-center justify-between">
                        <span>{t('discount')}:</span>
                        <span>{currencyFormat(item.discount || 0)} {CURRENCY_MONEY.VND}</span>
                    </div>
                </div>
            </div>
        )}

        <div className="flex flex-col w-full p-3 space-y-2">
            <div className="flex flex-row justify-end">

                <div className="flex flex-col gap-1 flex-none w-[433px]">
                    <div className="flex flex-row items-center justify-between">
                        <span className="text-gray-700">{t("total_amount_product")} ({data?.sales_order_items && data?.sales_order_items!.length} {t("product")})</span>
                        <span className="text-gray-700">{currencyFormat(data?.grand_total || 0)} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="text-gray-700">{t("tax_total")}</span>
                        <span className="text-gray-700">{currencyFormat(totalTax || 0)} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="text-gray-700">{t("shipping_fee")}</span>
                        <span className="text-gray-700">{currencyFormat(Number(data?.shipping_fee?.total_fee || 0))} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="text-gray-700">{t("discount_product")}</span>
                        <span className="text-gray-700">{currencyFormat(totalDiscount || 0)} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className="text-gray-700">{t("discount_order")}</span>
                        <span className="text-gray-700">{data?.discount_amount && data?.discount_amount > 0 ? `${currencyFormat(data?.discount_amount)}` : 0} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <div className="flex flex-row items-center justify-between text-[20px] leading-[28px] font-medium">
                        <span>{t("sum")}</span>
                        <span className="text-red-300">{currencyFormat(Number(data?.value_total!)
                        )} {CURRENCY_MONEY.VND}</span>
                    </div>
                    {data?.shipping_fee?.buyer_fee && <div className="text-red-300">
                        {t("warning_shipping_fee")}
                    </div>}
                </div>
                <div className="justify-betwwen"></div>
            </div>
        </div>
        <Modal
            closable={false}
            open={isUpdate}
            footer={null}
            onCancel={() => {
                setIsUpdate(false);
            }}
            className='ant-update-order'
        >
            <UpdateProductModal onCloseModal={setIsUpdate} />
        </Modal>

    </div>
})
