import { Dropdown } from "antd";
import classNames from "classnames";
import { ExportWarehouseModel, REASON_EXPORT_TYPE } from "core-model";
import { ListExportWarehouseProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListProvider, ButtonBase, ButtonIcon, Loading } from "web-components";
interface IProps {
    onSelect?: (item: any[]) => void;
    onRemove?: (item: any) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
}
export const SelectBillExportWarehouse = observer(({ label, onSelect, onRemove, ids, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [closeModel, setCloseModel] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item: any[]) => {
        onSelect && onSelect(item)
    }

    let provider = useMemo(() => {
        let p = new ListExportWarehouseProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                include: "items",
                status: "3",
                reason_type: REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR
            })
            provider.refreshData()
        }
    }, [isActiveDropdonw])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                ...provider.filter,
                query: keyword ? keyword : "",
            })
            provider.refreshData()
        }
    }, [keyword])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderItem = (item: ExportWarehouseModel, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row border-b border-gray-100 justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span className="text-lmd font-medium">{item.code}</span>
                <div className="text-xs flex flex-row space-x-8 items-center">
                    <div className="text-xs flex flex-col items-start">
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-500">{t("created_at")}:</span>
                            <span className="text-lxs text-gray-500">{moment(item.created_at).format("DD/MM/YY")}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-500">{t("person_create")}:</span>
                            <span className="text-lxs text-gray-500">{item.created_by?.fullname}</span>
                        </div>
                    </div>
                </div>
            </div>
            {ids?.find(x => x === item.id) ?
                <ButtonIcon
                    icon="delete-outline"
                    onClick={() => onRemove && onRemove(item)}
                    size="xs"
                />
                :
                <div className="group2-hover:visible invisible">
                    <ButtonBase
                        onClick={() => onSelectItem([item])}
                        label={t("add")!}
                        template="ActionBlueNoBorder"
                        size="xxs"
                    />
                </div>
            }
        </div>
    }

    const renderDropdown = () => {
        return <div className="bg-white  w-[262px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>

            {provider.data.length > 0 ?
                <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                    <BaseListProvider<any> data_provider={provider}
                        delegate={renderItem}
                    />

                    {provider.isFetchData &&
                        <div className="h-[300px] flex flex-col justify-center items-center" >
                            <Loading />
                        </div>
                    }
                </div>
                :
                provider.isFetchData ?
                    <div className="h-[300px] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                    :
                    <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                        <span>{t("product_not_found")}</span>
                    </div>
            }
            <div className="w-full border-t flex justify-center">
                <button
                    onClick={() => {
                        setCloseModel(true)
                        setActiveDropdonw(false)
                    }}
                    className="py-2">
                    <span className="text-blue-400">{t("multi_select")}</span>
                </button>
            </div>
        </div >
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
                        <span className="text-lmd text-blue-400 underline">{label}</span>
                    </button>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                            autoFocus
                            placeholder={t('search_bill') || ""}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-gray-100 w-full hover:none`}
                        />
                    </div>
                }
            </Dropdown>
            {/* <Modal
                closable={false}
                open={closeModel}
                footer={null}
                onCancel={() => {
                    setCloseModel(false);
                }}
                className='ant-mutiple-order-select'
            >
                <MultipleSelectPackageProvider>
                    <ModalMutipleSelectPackage
                        onCloseModal={(value) => setCloseModel(value)}
                    />
                </MultipleSelectPackageProvider>
            </Modal> */}
        </div >
    );
})







