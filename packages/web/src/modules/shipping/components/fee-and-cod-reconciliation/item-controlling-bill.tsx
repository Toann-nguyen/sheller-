import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Dropdown, MenuProps, Modal } from 'antd';
import classNames from 'classnames';
import { CodAndFeeModel, FEE_CHECK_BILL_STATUS } from 'core-model';
import { useManagementCodAndFeesContext } from 'core-modules';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { IconBase, Toast } from 'web-components';
interface IProps {
    item: CodAndFeeModel;
}
export const ItemControllingBill = ({ item }: IProps) => {
    const [t] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { setItemUpdate, setCreateOrUpdate, onRefresh, onDeleteBill } = useManagementCodAndFeesContext()

    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: 'edit',
            label: t('edit')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: 'delete',
            label: t('delete')
        }
    ];

    const onSelectType = (key, item) => {
        if (key == 'edit') {
            setItemUpdate(item)
            setCreateOrUpdate(true);
        }
        if (key == 'delete') {
            setItemUpdate(item)
            onConfirmDeleteBill()
        }
    }

    const handleDeleteBill = async () => {
        try {
            let res = await onDeleteBill(item.id!);
            if (!res.status) {
                Toast(res.message || "", 'error');
            } else {
                Toast(res.message || "", 'success');
                onRefresh();
            }
        } catch (error) {
            console.log(error)
        }
    }

    const onConfirmDeleteBill = async () => {
        Modal.confirm({
            title: t("warnning"),
            icon: <ExclamationCircleOutlined />,
            content: t("message_warnning"),
            okText: t("confirm"),
            cancelText: t("cancel"),
            onOk() {
                handleDeleteBill()
            },
            onCancel() {
            }
        });
    };

    return (
        <div
            className={classNames(' flex flex-row group2 pl-3 w-full border-b border-gray-100 hover:bg-gray-50')}
        >
            <div className="w-full relative pr-3 py-2 group">
                <div className="w-full flex flex-row flex-none items-center">
                    <div className="w-3/4">
                        <div className="w-full cursor-pointer" onClick={() => {
                        }}>
                            <span className='text-llg font-medium text-black'>{item?.code}</span>
                        </div>
                    </div>
                    <div className="w-1/4">
                        <div className="w-full flex justify-end">
                            <Dropdown
                                trigger={["click"]}
                                menu={{
                                    items: menus,
                                    selectable: true,
                                    onClick: ({ key }) => {
                                        onSelectType(key, item)
                                    }
                                }}
                            >
                                <button className=''>
                                    <IconBase icon='more-2' size={'20px'} />
                                </button>
                            </Dropdown>
                        </div>
                    </div>
                </div>
                <div className='w-full flex flex-row flex-none'>
                    <div className='w-1/5'>
                        <div className="w-full flex flex-row items-center space-x-1">
                            <IconBase icon='profile-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('person_create')}: {item?.created_by_name}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center space-x-1">
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>
                    <div className='w-1/5'>
                        <div className=' flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span className='font-normal text-md'>{t("controller")}: {item?.transportforcontrol_by_name}</span>
                        </div>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span className='font-normal text-md'>{t("fee_check_at")}: {moment(item.transportforcontrol_at, "YYYY-MM-DD HH:mm:ss").format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                    <div className='flex-1 font-medium flex justify-center'>
                        {item.status === FEE_CHECK_BILL_STATUS.STATUS_NEW &&
                            <span className='text-green-400'>{t("bill_new")}</span>
                        }
                        {item.status === FEE_CHECK_BILL_STATUS.STATUS_CONTROLING &&
                            <span className='text-orange-400'>{t("bill_inprogress")}</span>
                        }
                        {item.status === FEE_CHECK_BILL_STATUS.STATUS_FINISHED &&
                            <span className='text-blue-600'>{t("bill_complete")}</span>
                        }
                        {item.status === FEE_CHECK_BILL_STATUS.STATUS_CANCELED &&
                            <span className='text-red-400'>{t("bill_cancel")}</span>
                        }
                        {item.status === FEE_CHECK_BILL_STATUS.STATUS_DRAFT &&
                            <span className='text-gray-700'>{t("darft")}</span>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
