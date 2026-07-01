import { Dropdown, MenuProps } from 'antd';
import classNames from 'classnames';
import { TemplateEmailModel } from 'core-model';
import { TemplateEmailContextType } from 'core-modules';
import { AddvanceSettingAPI } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase, Toast } from 'web-components';

interface IProps {
    item: TemplateEmailModel;
    context?: any;
}

export const TemplateEmailItem = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('template-email');
    const { dataSelect, setCreate, setItemUpdate, onRefresh } = useContext(context) as TemplateEmailContextType;

    const menus: MenuProps['items'] = [
        {
            key: '1',
            label: t('update'),
            onClick: () => {
                setItemUpdate(item);
                setCreate(true);
            }
        },
        {
            key: '2',
            label: t('delete'),
            onClick: () => {
                onDeleteTemplateEmail(item)
            }
        },

    ];

    const onDeleteTemplateEmail = async (item) => {
        const res = await AddvanceSettingAPI.deleteTemplateEmail(item.id)
        if (res.Status) {
            Toast(res.Message, 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
    }


    return (
        <div className={classNames('w-full border-b border-gray-100 flex flex-row p-3 hover:shadow-md group justify-between items-center',
            { 'bg-blue-50': !!dataSelect.find((x) => x === item) })}>
            <div className=' flex flex-col space-y-1 '>
                <div className=' space-x-1 '>
                    <span className=' text-llg font-medium'>{item.name}</span>
                    <span>({t("code")}: {item.template_code})</span>
                </div>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='profile-outline' size={16} />
                    <span className='text-md '>{t("create_by")}:</span>
                    <span className='text-md '>{item.created_by_name}</span>
                </div>
                <div className=" flex flex-row space-x-10">
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='text-md '>{t("create_at")}:</span>
                        <span className='text-md '>{moment(item.created_at).format("DD/MM/YYYY")}</span>
                    </div>
                    {/* <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='tag-outline' size={16} />
                        <span className='text-md '>{t("useing")}:</span>
                        <span className='text-md '>
                            {item.used_for_entity == USING_TYPE.CONTACT && t("contact")}
                            {item.used_for_entity == USING_TYPE.AGENCY && t("agency")}
                            {item.used_for_entity == USING_TYPE.CUSTOMER && t("customer")}
                        </span>
                    </div> */}
                </div>
            </div>
            <div className=' flex flex-col h-full justify-between items-end'>

                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            // onSelectType(key, item)
                        }
                    }}
                >
                    <button className=' w-6 h-6 hover:bg-gray-100 rounded-full'>
                        <IconBase icon='more-2' size={16} />
                    </button>
                </Dropdown>
                <span className=' text-gray-500'>{t("update_email_last")} {moment(item.lastest_update_at).format("HH:mm DD/MM/YYYY")}</span>
            </div>
        </div >
    );
});
