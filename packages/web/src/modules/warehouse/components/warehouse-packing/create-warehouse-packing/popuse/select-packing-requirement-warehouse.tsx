import { Dropdown } from "antd";
import classNames from "classnames";
import { EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP, PACKING_REQUIREMENTS_WAREHOUSE_STATUS, REASON_PACKING_REQUIREMENTS_TYPE, TransferModel } from "core-model";
import { ListPackingRequirementProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase } from "web-components";
interface IProps {
    onSelect?: (item: TransferModel) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
    type: "combo" | "new_product"
}
export const SelectPackingReqireWarehouseContainer = observer(({ type, label, onSelect, ids, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const modalSelectRef = useRef<any>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item: TransferModel) => {
        onSelect && onSelect(item)
    }

    let provider = useMemo(() => {
        let p = new ListPackingRequirementProvider();
        p.setFilter({
            status: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED,
            include: "items",
            reason_type: type === "combo" ? REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP : REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE,
            reference_exculde: EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP.REFERENCE_EXCULDE_PACKING
        })
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({
            ...provider.filter,
            query: keyword
        })
        provider.refreshData();
        setTimeout(() => {
            forceUpdate()
        }, 2000)
    }, [keyword])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full h-[44px] flex flex-row justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <div className="flex flex-row space-x-1 items-center">
                    <span>{item.code}</span>
                    {/* <IconBase icon="profile-outline" size={12} color={Colors.gray[500]} /> */}
                    <span className="text-xs">({t("person_create")}: {item.created_by.fullname})</span>
                </div>

                <div className="text-xs text-gray-500 flex flex-row items-center space-x-4">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>

                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{t("packing_term_at")}: {moment(item.packing_due_date).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            {
                ids?.find(x => x === item.id) ?
                    <ButtonIcon
                        icon="delete-outline"
                        onClick={() => onSelectItem(item)}
                        size="xs"
                    />
                    :
                    <div className="group2-hover:visible invisible">
                        <ButtonBase
                            onClick={() => onSelectItem(item)}
                            label={t("add_button")!}
                            template="ActionBlueNoBorder"
                            size="xxs"
                        />
                    </div>
            }
        </div >
    }

    const renderDropdown = () => {
        return <div className="bg-white  w-[540px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>
            {provider.data.length > 0 ?
                <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                    <BaseListProvider<any> data_provider={provider}
                        delegate={renderItem}
                    />
                </div>
                :
                <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" id="table-select-availabel-data">
                    <span>{t("data_not_found")}</span>
                </div>
            }
            {/* <div className="w-full border-t flex justify-center">
                <button className="py-2" onClick={() => {
                    modalSelectRef.current.open()
                    setActiveDropdonw(false)
                }}>
                    <span className="text-blue-400">{t("multi_select")}</span>
                </button>
            </div> */}

        </div>
    }

    const onActiveDrop = (e) => {
        setActiveDropdonw(true)
    }
    return (
        <div className="relative w-full flex-col flex">

            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value);
                }}
            >
                {!isActiveDropdonw ?
                    <button
                        onClick={(e) => {
                            onActiveDrop(e)
                        }}
                        className="w-full flex flex-row items-center justify-start">
                        <span className="text-lmd text-blue-400">{label}</span>
                    </button>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={t('search') || ""}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-gray-100 w-full hover:none`}
                        />
                    </div>
                }
            </Dropdown>

        </div >
    );
})



