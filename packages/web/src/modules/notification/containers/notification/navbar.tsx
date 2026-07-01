import { Dropdown } from 'antd';
import { ACTION_MARK_READALL } from 'core-model';
import { useNotificationContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, IconBase, Toast } from 'web-components';
import { FilterNotifyByStatus } from './filter-notify-by-status';

export const NotiNavbar = observer(() => {
    const [t, i18n, ready] = useTranslation("notification")
    const { indexPage, pageSize, total, onNext, onPrev, data, onRefresh, setDataSelect, dataSelect, updateNotificationStatus } = useNotificationContext();

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const dataOperation = [
        {
            key: "1",
            label: t("mark_read"),
        },
        {
            key: "2",
            label: t("mark_unread"),
        }
    ]

    const handleSelectType = (type) => {
        if (type) {
            setDataSelect(data.filter(el => el.status == type))
        }
        if (!type) {
            setDataSelect([])
        }
    }

    const handleClick = async () => {
        try {
            let res = await updateNotificationStatus(ACTION_MARK_READALL.NO)
            if (res.status) {
                ""
                Toast(res.message || "", 'success')
                onRefresh()
                window.eventEmiter.emit("resfheshPopupNotification")
            } else {
                Toast(res.message || "", 'error')
            }
        } catch (error) {
            console.warn(error)
        }
    }

    const renderDropdown = () => {
        return (
            <div className="bg-white py-2 shadow-md rounded-md flex-none" >
                {
                    dataOperation.map((item) => {
                        return (
                            <div
                                key={item?.key}
                                className="hover:bg-blue-50 cursor-pointer p-2"
                                onClick={() => {
                                    handleClick()
                                }}
                            >
                                {item?.label}
                            </div>
                        )
                    })
                }
            </div >
        )
    }

    return (
        <div className='h-[44px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
            <div className='flex flex-row space-x-2 items-center'>
                <FilterNotifyByStatus
                    onSelect={(type) => { handleSelectType(type) }}
                />
                <Dropdown
                    trigger={["click"]}
                    dropdownRender={() => renderDropdown()}
                // menu={{
                //     items: dataOperation,
                //     // selectable: true,
                //     onClick: ({ key }) => { handleClick() }
                // }}
                >
                    <button className='flex flex-row space-x-2 items-center'>
                        <span>{t("select_operation")}</span>
                        <IconBase icon='arrowdown' size={16} />
                    </button>
                </Dropdown>
            </div>
            {
                <div className='flex flex-row items-center'>
                    <span className='text-xs mr-2 text-gray-800'>
                        {/* {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('notification')} */}
                        {showIndexTemp}-{pageSizeTemp} {t('notification')}
                    </span>
                    <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                        disabled={indexPage === 1}
                    />
                    <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                        disabled={pageSize * indexPage >= total}
                    />
                </div>
            }
        </div >
    );
});
