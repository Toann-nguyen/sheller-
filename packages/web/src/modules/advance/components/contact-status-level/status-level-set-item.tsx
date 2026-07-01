import { Dropdown, MenuProps, Switch } from 'antd';
import classNames from 'classnames';
import { LeadLevelSetModel } from 'core-model';
import { ContactLevelStatusContextType, ContactStatusLevelContext, useCreateContactStatusLevelSetContext } from 'core-modules';
import { AddvanceSettingAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonIcon, IconBase, Toast } from 'web-components';

interface IProps {
    item: LeadLevelSetModel;
    context?: any;
}

export const StatusLevelSetItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { setCreate, setItemUpdate, onRefresh, dataSelect, setDataSelect } = useContext(
        ContactStatusLevelContext
    ) as ContactLevelStatusContextType;
    const { data } = useCreateContactStatusLevelSetContext()

    const menus: MenuProps['items'] = [
        {
            key: 'update',
            label: t('update')
        },
        // {
        //     key: 'delete',
        //     label: t('delete')
        // },
    ];

    const onSelectType = (key, item) => {
        if (key == 'update') {
            data!.id = item.id;
            setItemUpdate(item)
            setCreate(true);
        }
    };

    const handleChangeStatus = async (item) => {
        let param: any = {}
        if (item.is_active == 1) {
            param.is_active = 0
            param.name = item.name
        }
        if (item.is_active == 0) {
            param.is_active = 1
            param.name = item.name
        }
        showLoading()
        const res = await AddvanceSettingAPI.updateLevelSet(item.id, param)
        if (res.Status) {
            Toast(res.Message, 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
        hideLoading()
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <div className='flex-[2] flex flex-col space-y-2'>
                <span className='text-llg font-medium '>{item.name}</span>
                <div className='flex flex-col space-y-1 w-full'>
                    <div className='text-gray-700 flex flex-row items-center space-x-1'>
                        <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                        <span className='text-lmd'>{t("person_import")}: {item?.created_by_name}</span>
                    </div>
                    <div className='text-gray-500 flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                        <span className='text-lmd'>{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            <div className='flex flex-row items-center justify-start flex-[1] space-x-1'>
                {
                    item.product_ids && item.product_ids[0]?.name &&
                    <div className='flex flex-row space-x-1'>
                        <IconBase icon='product-outline' size={16} color={"currentColor"} />
                        <span className='text-lmd'>{item.product_ids && item.product_ids[0]?.name} </span>
                    </div>
                }
                {item.product_ids && item.product_ids.length > 2 &&
                    <div className='flex flex-row space-x-1 items-center'>
                        <span>{t("and")}</span>
                        <span className='text-blue-400 text-lmd'>{item.product_ids && item.product_ids.length - 1} {t("more")}</span>
                    </div>
                }
            </div >
            <div className='flex-[1] flex flex-row items-center justify-end'>
                <div className='flex flex-row items-center gap-2'>
                    <Switch
                        checked={Boolean(item.is_active)}
                        onChange={() => { handleChangeStatus(item) }}
                        size='small'
                    />
                    <Dropdown
                        trigger={['click']}
                        menu={{
                            items: menus,
                            selectable: true,
                            onClick: ({ key }) => {
                                onSelectType(key, item);
                            }
                        }}
                    >
                        <ButtonIcon
                            className='text-gray-400'
                            icon='more-2'
                            size='small'
                        />
                    </Dropdown>
                </div>
            </div>
        </div >
    );
});
