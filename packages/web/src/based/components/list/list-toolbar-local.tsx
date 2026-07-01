import { Dropdown, MenuProps } from 'antd';
import { IBaseContextLocalType } from "core-context";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { ButtonIcon, IconBase } from "web-components";
interface IProps<T, F> {
    label?: string;
    context?: any;
}
export const ListToolbarLocal = <T, F>({ label, context }: IProps<T, F>) => {
    const { indexPage, pageSize, total, onNext, onPrev, setPageSize } = useContext(context) as IBaseContextLocalType<T>;
    const [t, i18n, ready] = useTranslation('common')

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const items: MenuProps['items'] = [
        { key: 3, label: '3' },
        { key: 5, label: '5' },
        { key: 10, label: '10' },
        { key: 25, label: '25' },
        { key: 40, label: '40' },
        { key: 80, label: '80' },
        { key: 100, label: '100' },
    ];

    const onSelectItem = (key) => {
        setPageSize(key);
    }

    return (
        <div className="h-[32px] min-w-[440px] bg-gray-50 flex-none px-3 flex justify-between items-center">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-xs text-gray-700">{t("show")}</span>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items,
                        selectable: true,
                        selectedKeys: [pageSize.toString()],
                        onClick: ({ key, domEvent }) => {
                            onSelectItem(key)
                            domEvent.stopPropagation();
                        }
                    }}
                >
                    <div className="flex flex-row items-center space-x-1 px-3 py-1 border border-gray-100 rounded-sm">
                        <span className="text-lmd font-normal text-black">{pageSize}</span>
                        <IconBase icon="arrowdown" size={"12px"} color={Colors.black} />
                    </div>
                </Dropdown>
                <span className="text-xs text-gray-700">{label ? label : ""}/{t('page')}</span>
            </div>
            {total > 0 &&
                <div className="flex flex-row items-center">
                    <span className="text-xs mr-2 text-gray-700">{showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ""}</span>
                    <ButtonIcon icon="arrowleft"
                        onClick={onPrev}
                        size="xs"
                        className=""
                    />
                    <ButtonIcon icon="arrowright"
                        onClick={onNext}
                        size="xs"
                        className=""
                    />
                    <ButtonIcon icon="settings-outline"
                        onClick={() => { }}
                        size="xs"
                        className=""
                    />
                </div>
            }
        </div>
    );
}

