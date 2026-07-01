import { Dropdown } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { InventoryPackageExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarListTransitionPackageCheck = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const onToggleSelect = (newValue) => {
        data.transit_bill.map((item) => {
            item.packages?.forEach(el => {
                el.selected = newValue
            });
        })
    }

    let isSelect = false;
    let selectAll = false;
    let packages: InventoryPackageExtend[] = [];
    data.transit_bill.forEach((item) => {
        packages = packages.concat(item.packages || []);
    })
    if (packages?.filter(x => x.selected).length > 0 && packages?.filter(x => x.selected).length < packages?.length) {
        isSelect = true;
    }
    if (packages.filter(x => x.selected).length == packages?.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        data.transit_bill?.map((item) => {
            item.packages?.map((x => {
                if (x?.selected) {
                    x.quality = t("good_quality")!
                }
            }))
        })
    }

    const onSelectOption2 = () => {
        data?.transit_bill?.map((item) => {
            item.packages?.map((x => {
                if (x?.selected) {
                    x.quality = t("bad_quality")!
                }
            }))
        })
    }

    const onSelectOption3 = () => {
        data?.transit_bill?.map((item) => {
            item.packages?.map((x => {
                x.quality = undefined;
                x.isChosePosition = 0
                x.position = undefined
            }))
        })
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
                            key: "1",
                            label: t("good_quality"),
                            onClick: () => onSelectOption1()
                        },
                        {
                            key: "2",
                            label: t("bad_quality"),
                            onClick: () => onSelectOption2()
                        },
                        {
                            key: "3",
                            label: t("Reset_values"),
                            onClick: () => onSelectOption3()
                        },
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
