import { Dropdown } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarListProductCheck = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const onToggleSelect = (newValue) => {
        data.products.map((item) => {
            item.selected = newValue;
        })
    }

    let isSelect = false;
    let selectAll = false;

    if (data.products?.filter(x => x.selected).length > 0 && data.products?.filter(x => x.selected).length < data.products?.length) {
        isSelect = true;
    }
    if (data.products.filter(x => x.selected).length == data.products?.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        data.products?.map(el => {
            el.real_qty_checking.map(el => {
                el.quantity = 0
            })
            el.quality = t("product_not_found") as string
            return el
        });
    }

    const onSelectOption2 = () => {
        data.products?.map(el => {
            el.quality = t("bad_quality") as string
            return el
        });
    }

    const onSelectOption3 = () => {
        data.products?.map(el => {
            el.quality = t("good_quality") as string
            return el
        });
    }

    const onReset = () => {
        data.products?.map(el => {
            el.real_qty_checking.map(el => {
                el.quantity = 0
            })
            el.quality = ""
            el.isChosePosition = 0
            el.positions = []
            return el
        });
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
                            label: t("product_not_found"),
                            onClick: () => onSelectOption1()
                        },
                        {
                            key: "1",
                            label: t("bad_quality"),
                            onClick: () => onSelectOption2()
                        },
                        {
                            key: "2",
                            label: t("good_quality"),
                            onClick: () => onSelectOption3()
                        },
                        {
                            key: "3",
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