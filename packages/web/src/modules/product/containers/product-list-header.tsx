import { MenuProps } from 'antd';
import { StatusSortProductList } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ProductListingsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonAdd } from 'web-components';
interface IProps {
    context: any;
}

export const ProductListHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product');
    const { filter, setCreate, isCreate, onRefresh, isImport, setImport } = useContext(props.context) as ProductListingsContextType;
    const [stateAction, setStateAction] = useState<string>("create");

    const items: MenuProps['items'] = [
        {
            key: StatusSortProductList.created_at,
            label: t('created_at_new'),
        },
        {
            key: StatusSortProductList.assign_at,
            label: t('created_at_old'),
        },
    ];

    const onToggleAction = () => {
        if (stateAction === "import")
            setImport(!isImport)
        else
            setCreate(!isCreate)
    }

    return (
        <div className='w-full flex justify-between px-3 pt-3 pb-[7px] border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className="flex flex-row space-x-2 items-start">
                {/* <div className='flex flex-col'>
                    <ButtonBase
                        iconLeft='change-outline'
                        label={t('sync_course') || ''}
                        size='xs'
                        onClick={() => { }}
                        template="ActionBaseBorder"
                    />
                    <span className='text-lsm text-gray-500'>{t('latest_sync')}: 10:56 05/04/2023</span>
                </div> */}
                {checkPermission(GroupCodeKey.product)?.find(x => x === PermissionShortKey.add) &&
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: t('add_new'),
                                onClick: () => {
                                    setStateAction("create")
                                    setCreate(true)
                                }
                            },
                            {
                                key: '2',
                                label: t('add_service'),
                                onClick: () => {
                                    setStateAction("service")
                                }
                            },
                            {
                                key: '3',
                                label: t('import_product'),
                                onClick: () => {
                                    setStateAction("import")
                                    setImport(true)
                                }
                            },
                            // {
                            //     key: '4',
                            //     label: t('history'),
                            //     onClick: () => {
                            //         setStateAction("history")
                            //     }
                            // },
                            // {
                            //     key: '5',
                            //     label: t('update_product'),
                            //     onClick: () => {
                            //         setStateAction("update")
                            //     }
                            // },
                        ]}
                        iconLeft={"add-outline"}
                        label={t('add_new') || ''}
                        template='ActionBlueOutline'
                        onClick={onToggleAction}
                    />
                }
            </div>
        </div>
    );
});
