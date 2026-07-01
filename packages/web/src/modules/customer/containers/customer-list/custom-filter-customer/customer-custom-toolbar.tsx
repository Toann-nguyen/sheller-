
import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { useHookCustomer } from "core-modules";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";
import { ModalSelectTracker } from "web-container";
import { useStores } from "web-store";
interface IProps<T, F> {
    label?: string;
    context?: any;
}
export const CustomCustomerFilerToolBar = <T, F>({ label, context }: IProps<T, F>) => {
    const { indexPage, pageSize,
        setPageSize, onRefresh,
        total, onNext, onPrev,
        dataView,
        trackerSelected, setTrackerSelected
    } = useHookCustomer();
    let isHidden = dataView.length > 0;
    const [t, i18n, ready] = useTranslation('common')
    const { uiStore } = useStores();
    const [tContact] = useTranslation('contact', { keyPrefix: 'filter' })
    const [openTrackerModal, setOpenTrackerModal] = useState(false);

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const handleSelectTracker = (value) => {
        uiStore!.trackerCustomer = value;
    }

    return (
        <div className="h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100">
            {!isHidden && <div className="flex flex-row space-x-2.5">
                <Tooltip title={tContact("setting_tracker")}>
                    <button
                        onClick={() => {
                            setOpenTrackerModal(true)
                        }}
                    >
                        <IconBase icon="settings-outline" size={16} color={Colors.gray[500]} />
                    </button>
                </Tooltip>
                <div className="flex flex-row space-x-1 items-center text-gray-700 text-lmd">
                    <span>{tContact("tracker_uesed")}:</span>
                    {
                        uiStore?.trackerCustomer ?
                            <span>{uiStore?.trackerCustomer.name}</span>
                            :
                            <span>{tContact("emty_tracker")}</span>
                    }
                </div>
            </div>}
            <div className={
                classNames("flex flex-row items-center justify-between  space-x-3",
                    { "w-full": isHidden }
                )
            }>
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
                    {/* <span className='text-xs text-gray-700'>{label ? label : ''}</span> */}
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
            {openTrackerModal &&
                <ModalSelectTracker
                    setOpen={setOpenTrackerModal}
                    openModal={openTrackerModal}
                    trackerCurrent={uiStore?.trackerCustomer}
                    setTrackerCurrent={(value) => handleSelectTracker(value)}
                />
            }
        </div>

    );
}
