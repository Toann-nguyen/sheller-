import { Dropdown } from "antd";
import { ACTION_RECONCILIATION_TYPE } from "core-model";
import { useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarBillOfLadingCheck = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()

    const onToggleSelect = (newValue) => {
        data.dataOrder.map((item) => {
            item.bill_of_lading?.forEach(el => {
                el.isCheck = newValue
            });
        })
    }

    let isSelect = false;
    let selectAll = false;
    let dataBill: BillOfLadingForControlModel[] = [];
    data.dataOrder.forEach((item) => {
        dataBill = dataBill.concat(item.bill_of_lading || []);
    })
    if (dataBill?.filter(x => x.isCheck).length > 0 && dataBill?.filter(x => x.isCheck).length < dataBill.length) {
        isSelect = true;
    }
    if (dataBill?.filter(x => x.isCheck).length == dataBill.length) {
        selectAll = true;
    }


    const onSelectOption1 = () => {
        data.dataOrder?.forEach((x) => {
            x.bill_of_lading = x.bill_of_lading.map(el => {
                if (el.isCheck) {
                    el.controlling_results_status = ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_JOINT
                }
                return el
            })
        })
    }

    const onSelectOption2 = () => {
        data.dataOrder?.forEach((x) => {
            x.bill_of_lading = x.bill_of_lading.map(el => {
                if (el.isCheck) {
                    el.controlling_results_status = ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE
                }
                return el
            })
        })
    }



    return <div className="px-3 h-10 flex-none flex flex-row justify-between">
        <div className="flex flex-row space-x-2 text-xs items-center">
            {!selectAll &&
                <button
                    onClick={() => onToggleSelect(true)}
                >
                    <span className=" text-blue-400">{t('select_all')}</span>
                </button>
            }
            {(isSelect) &&
                <span>{t("or").toLocaleLowerCase()}</span>
            }
            {(selectAll || isSelect) &&
                <button
                    onClick={() => onToggleSelect(false)}
                >
                    <span className=" text-blue-400">{t('unselect_all')}</span>
                </button>
            }
        </div>
        {(selectAll || isSelect) &&
            <Dropdown
                menu={{
                    items: [
                        {
                            key: "0",
                            label: t("fit"),
                            onClick: () => onSelectOption1()
                        },
                        {
                            key: "1",
                            label: t("need_discuss"),
                            onClick: () => onSelectOption2()
                        },
                    ]
                }}
            >
                <button>
                    <span className=" text-blue-400 text-xs underline">{t('fast_select_value')}</span>
                </button>
            </Dropdown>
        }
    </div>
})