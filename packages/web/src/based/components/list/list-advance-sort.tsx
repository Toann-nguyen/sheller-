import { Dropdown } from "antd";
import { IBaseContextType } from "core-context";
import { debounce } from "debounce";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, CheckBox, IconBase, InputBox, Toast } from "web-components";
import { IItemSort } from "web-container";
interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}
export const ListAdvanceSort = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const [t] = useTranslation("common")
    const { isShowFilter, setShowFilter, setShowSetting, dataView, onRefresh, filter, data, dataSelect, setDataSelect, openEmail, setIsOpenEmail } = useContext(context) as IBaseContextType<T, F>;
    const onSelect = () => {
        if (dataSelect.length === data.length) {
            setDataSelect([])
        } else {
            setDataSelect(data)
        }
    }
    let isHidden = dataView.length > 0;
    const [isSearch, setSearch] = useState<boolean>(false)

    const onSendEmail = () => {
        if (dataSelect.length === 0) return Toast(t("not_receiver"), "error");
        setIsOpenEmail(!openEmail)
    }

    return (
        <>
            <div className="h-10 min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between">
                <div className="flex flex-row space-x-1">
                    <div className="w-10 h-10 justify-center items-center flex">
                        <CheckBox
                            checked={dataSelect.length === data.length && data.length > 0}
                            onChange={onSelect}
                        />
                    </div>
                    <ButtonIcon
                        icon="refresh-outline"
                        size="small"
                    />
                    <ButtonIcon
                        icon="sms-outline"
                        size="small"
                    />
                    <ButtonIcon
                        icon="mail-outline"
                        size="small"
                        onClick={onSendEmail}
                    />
                    <ButtonIcon
                        icon="search-outline"
                        size="small"
                        onClick={() => { setSearch(!isSearch) }}
                    />
                </div>

                <div className="flex flex-row items-center">
                    {dataSort &&
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    filter.sort = item.key;
                                    onRefresh();
                                }
                            }}
                        >
                            <button className="space-x-1 flex flex-row items-center">
                                <ButtonIcon
                                    icon="sort-outline"
                                    size="small"
                                />
                                {!isHidden &&
                                    <>
                                        <span className="text-lmd font-medium">{dataSort?.find(x => x.key === filter.sort)?.label}</span>
                                        <IconBase icon="arrowdown" size={"16px"} />
                                    </>
                                }

                            </button>
                        </Dropdown>
                    }
                    <ButtonIcon
                        icon={isShowFilter ? "filter" : "filter-outline"}
                        size="small"
                        onClick={() => { setShowFilter(!isShowFilter) }}
                    />
                    <ButtonIcon
                        onClick={() => { setShowSetting(true) }}
                        icon="settings-outline"
                        size="small"
                    />
                </div>
            </div>
            {isSearch &&
                <div className="h-10 min-w-[440px] w-full flex-none flex flex-row space-x-1 items-center px-3">
                    <InputBox
                        autoFocus
                        className="w-full"
                        placeholder={t('search')!}
                        onChange={debounce((value) => {
                            if (value.length > 2) {
                                filter.query = value;
                                onRefresh()
                            }
                            if (!value) {
                                filter.query = undefined
                                onRefresh()
                            }
                        }, 1000)}
                    />
                </div>
            }
        </>
    );
}
