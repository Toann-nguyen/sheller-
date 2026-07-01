import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useDetailOrderContext } from "core-modules";
import { ORDER_PAY_TYPE, dataPaymentType } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { CaculatorPaymentDeposit } from "./caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "./caculator-payment-one-deposit";
import { HeaderTableProduct } from "./header-table-product";
import { ItemCreateProduct } from "./item-order";
import './style.css';
interface IProps {
    onCloseModal: (value: boolean) => void;
}

const UpdateProductModal = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, loading, updateProduct, onRefresh } = useDetailOrderContext();

    const onSubmit = async () => {
        try {
            showLoading();
            let res = await updateProduct();
            hideLoading();
            if (res.status) {
                onRefresh();
                Toast(t("update_success"), "success")
                onCloseModal(false)
            } else {
                Toast(t(res.message), "error")
            }

        } catch (e) {
            hideLoading();
        }


    }
    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        data!.option_deposit!.data_deposit = [];
        data!.option_payment = item;
    };

    const onClose = () => {
        onCloseModal(false);
    }

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.discount_order = currencyFormatToInt(newValue)
    }

    return <div className=" relative w-full flex flex-col  ">
        <div className=" border-b flex flex-row justify-between items-center p-4">
            <span className=" font-medium text-llg">{t("edit_order")} </span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" />
            </button>
        </div>
        <div className=" w-full flex flex-col overflow-y-auto h-[550px]">
            <div className=" p-4  ">
                <HeaderTableProduct />
                <div className="flex flex-col w-full h-[200px] overflow-y-auto">
                    {data?.product_list && data?.product_list?.map((item, index) =>
                        <ItemCreateProduct item={item} index={index} key={index} />
                    )}
                </div>
                {data!.product_list && data?.product_list!.length! > 0 &&
                    <>
                        <div className="border-x w-full flex flex-row justify-end pr-10 border-b border-gray-100">
                            <div className="flex flex-row  py-2">
                                <div className="w-full flex flex-row justify-end ">
                                    <span className=" mr-8">{t("discount_order")}:</span>
                                    <input
                                        onChange={(e) => onChangeDiscount(e.target.value)}
                                        value={data!.discount_order && !isNaN(data!.discount_order) && String(data!.discount_order) !== "0" ?
                                            currencyFormat(data!.discount_order) : ""}
                                        type="text"
                                        className=" w-[100px] focus:outline-none border-b text-end" />
                                </div>
                            </div>
                        </div>
                        <div className="border-x w-full flex flex-row justify-end space-x-20 pr-9 pt-3 pb-[14px] border-b border-gray-100">
                            <div className="flex flex-col items-end">
                                <span className="font-medium text-black">{t('sum')} ({CURRENCY_MONEY.VND})</span>
                            </div>
                            <div className="flex flex-col items-end ">
                                <span className="font-medium text-black pr-2">{currencyFormat(Math.round((data!.totalProductPayment)))}</span>
                            </div>
                        </div>
                    </>
                }
            </div>
            {data?.totalProductPayment !== data?.order!.value_total &&
                <div className="px-4 text-orange-400 font-normal font-['SF Pro Display'] gap-x-1 flex items-center">
                    <IconBase icon="warning" color={Colors.orange[400]} size={16} />
                    <span>{t("warning")} </span>
                </div>
            }

            {data?.totalProductPayment !== data?.order!.value_total &&
                <div className="px-3 pb-20">
                    <div className="px-3 py-2">
                        <span className="font-medium">{t('payment_plan')}</span>
                    </div>
                    {dataPaymentType.map((item, index) =>
                        <div key={index} className={classNames("flex flex-col", { "bg-gray-50": data?.option_payment === item.type })}>
                            <button
                                className="flex flex-row items-center h-8 px-2"
                                disabled={data?.option_payment === item.type}
                                onClick={() => { onSelectOptionPayment(item.type) }}
                            >
                                <Icon path={data?.option_payment === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"14px"}
                                    color={data?.option_payment === item.type ? Colors.blue[700] : Colors.gray[400]}
                                    style={{ marginRight: 8 }} />
                                <span className="font-medium">{t(item.name)} {item.type === ORDER_PAY_TYPE.PAYOFF ? `(${currencyFormat(Math.round(data!.totalProductPayment))} ${CURRENCY_MONEY.VND})` : ""}</span>
                            </button>
                            {data?.option_payment === ORDER_PAY_TYPE.MULTIPLE && data?.option_payment === item.type &&
                                <CaculatorPaymentDeposit />
                            }
                            {data?.option_payment === ORDER_PAY_TYPE.PAYOFF && data?.option_payment === item.type &&
                                <CaculatorPaymentOneDeposit />
                            }
                        </div>
                    )}
                </div>}
        </div>


        <div className=" bg-white absolute bottom-0  w-full flex flex-row justify-end p-4 border-t gap-x-3">
            <ButtonBase size="xs" label={t("cancle")!} onClick={() => onClose()} />
            <ButtonBase
                template="ActionBlue"
                iconLeft="done" size="xs" label={t("confirm")!} onClick={() => onSubmit()} />
        </div>

    </div>
})
export default UpdateProductModal;