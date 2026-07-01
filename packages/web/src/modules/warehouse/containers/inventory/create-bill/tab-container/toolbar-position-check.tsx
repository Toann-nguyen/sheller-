import { Dropdown } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarPositionCheck = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const onToggleSelect = (newValue) => {
        data.positions.map((item) => {
            item.products?.forEach(el => {
                el.selected = newValue
            });
        })
    }

    let isSelect = false;
    let selectAll = false;
    let products: InventoryProductModel[] = [];
    data.positions.forEach((item) => {
        products = products.concat(item.products || []);
    })
    if (products?.filter(x => x.selected).length > 0 && products?.filter(x => x.selected).length < products?.length) {
        isSelect = true;
    }
    if (products.filter(x => x.selected).length == products?.length) {
        selectAll = true;
    }



    const onSelectOption1 = () => {

    }

    const onSelectOption2 = () => {

    }

    const onSelectOption3 = () => {

    }

    const onSelectOption4 = () => {

    }

    const onReset = () => {

    }

    return <div className="px-3 h-10 flex-none border-b flex flex-row justify-between">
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
                            label: t("Sufficient_quantity_and_quality_assurance"),
                            onClick: () => onSelectOption1()
                        },
                        {
                            key: "1",
                            label: t("Sufficient_quantity"),
                            onClick: () => onSelectOption2()
                        },
                        {
                            key: "2",
                            label: t("bad_quality"),
                            onClick: () => onSelectOption3()
                        },
                        {
                            key: "3",
                            label: t("good_quality"),
                            onClick: () => onSelectOption4()
                        },
                        {
                            key: "4",
                            label: t("Reset_values"),
                            onClick: () => onReset()
                        }
                    ]
                }}
            >
                <button>
                    <span className=" text-blue-400 text-xs underline">{t('enter_quick_result')}</span>
                </button>
            </Dropdown>
        }
    </div>
})
