import { Dropdown } from "antd";
import { IBaseContextType } from "core-context";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";
interface IProps<T, F> {
    label?: string;
    context?: any;
}
export const ListToolbar = <T, F>({ label, context }: IProps<T, F>) => {
    const { indexPage, pageSize,
        setPageSize, onRefresh,
        total, onNext, onPrev } = useContext(context) as IBaseContextType<T, F>;
    const [t, i18n, ready] = useTranslation('common')

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className="h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100">
            <div className='flex flex-row space-x-1'>
                <span className='text-xs text-gray-700'>{t('show')}:</span>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: [
                            { key: 25, label: '25' },
                            { key: 50, label: '50' },
                            { key: 100, label: '100' },
                            { key: 200, label: '200' },
                        ],
                        selectable: true,
                        selectedKeys: [pageSize.toString()],
                        onClick: (item) => {
                            setPageSize(Number(item.key));
                            onRefresh();
                        }
                    }}>
                    <div className='px-1 flex flex-row items-center'>
                        <span className='text-xs text-black'>{pageSize}</span>
                        <IconBase icon='arrowdown' size={12} />
                    </div>
                </Dropdown>
                <span className='text-xs text-gray-700'>{label ? label : ''}</span>
            </div>
            {total > 0 &&
                <div className="flex flex-row items-center">
                    <span className="text-xs mr-2 text-gray-800">{showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ""}</span>
                    <ButtonIcon icon="arrowleft"
                        onClick={onPrev}
                        size="xs"
                        className="bg-gray-50"
                    />
                    <ButtonIcon icon="arrowright"
                        onClick={onNext}
                        size="xs"
                        className="bg-gray-50"
                    />
                </div>
            }
        </div>

    );
}
