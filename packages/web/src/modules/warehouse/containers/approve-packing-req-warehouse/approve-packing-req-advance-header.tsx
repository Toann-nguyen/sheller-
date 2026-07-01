import { Dropdown, Modal } from "antd";
import { IBaseContextType } from "core-context";
import { APPROVE_PACKING_REQ_WAREHOUSE_STATUS } from "core-model";
import { WarehouseApprovePackReqUseCase, useWarehouseApprovePackReqContext } from "core-modules";
import debounce from "debounce";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonIcon, IconBase, Toast } from "web-components";
import { IItemSort } from "web-container";
import { ModalMultiRefuse } from "./modal-multi-refuse/modal-multi-refuse";
interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}
export const ApprovePackReqAdvanceSort = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('approve-packing-req');
    const [closeModal, setCloseModal] = useState(false);
    const { dataSelect, setDataSelect } = useWarehouseApprovePackReqContext()
    const {
        isShowFilter,
        setShowFilter,
        onRefresh,
        filter
    } = useContext(context) as IBaseContextType<T, F>;

    const handleSaveExchange = async () => {
        const requestPackingIds = dataSelect.map((item) => item.id);
        let params = {
            request_packing_ids: requestPackingIds,
            status: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING
        }
        let p = new WarehouseApprovePackReqUseCase();
        await p.postDataApprovePackReq(params)
        if (p) {
            setDataSelect([])
            Toast(t("exchange_success"), 'success')
            onRefresh()
        } else {
            Toast(t("exchange_error"), 'error')
        }
    }
    const handleSaveApprove = async () => {
        const requestPackingIds = dataSelect.map((item) => item.id);
        let params = {
            request_packing_ids: requestPackingIds,
            status: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_ACCEPTED
        }
        let p = new WarehouseApprovePackReqUseCase();
        await p.postDataApprovePackReq(params)
        if (p) {
            setDataSelect([])
            Toast(t("approve_success"), 'success');
            onRefresh()
        } else {
            Toast(t("approve_error"), 'error')
        }
    }
    const getStatusFromSelectedData = () => {
        if (dataSelect.length === 0) return null;
        const status = dataSelect[0].status;
        for (let i = 1; i < dataSelect.length; i++) {
            if (dataSelect[i].status !== status) {
                return null;
            }
        }
        return status;
    };

    const commonStatus = getStatusFromSelectedData();

    return <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
        <div
            className={
                'border border-gray-100 px-3 w-1/2 my-1.5 ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
            }
        >
            <IconBase icon='search-outline' size={'16px'} />
            <input
                className='w-full text-md ml-2 bg-transparent outline-none border-0'
                placeholder={'Tìm kiếm'}
                onChange={debounce((value) => {
                    if (value.target.value.length > 2) {
                        filter.query = value.target.value;
                        onRefresh()
                    }
                    if (!value.target.value) {
                        filter.query = undefined
                        onRefresh()
                    }
                }, 1000)}
            />
        </div>

        <div className='flex flex-row items-center'>
            {dataSelect.length > 0 && commonStatus !== null ? (
                <>
                    {commonStatus === 1 ? (
                        <ButtonAdd
                            menus={[
                                {
                                    key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
                                    label: t('exchange'),
                                    onClick: () => {
                                        handleSaveExchange();
                                    },
                                },
                                {
                                    key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                    label: t('refuse'),
                                    onClick: () => {
                                        setCloseModal(true);
                                    },
                                },
                            ]}
                            onClick={() => {
                                handleSaveApprove();
                            }}
                            iconLeft={'done-outline'}
                            label={t('approve')!}
                            template='ActionBlueOutline'
                        />
                    ) : commonStatus === 3 ? (
                        <ButtonAdd
                            menus={[
                                {
                                    key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                    label: t('refuse'),
                                    onClick: () => {
                                        setCloseModal(true);
                                    },
                                },
                            ]}
                            onClick={() => {
                                handleSaveApprove();
                            }}
                            iconLeft={'done-outline'}
                            label={t('approve')!}
                            template='ActionBlueOutline'
                        />
                    ) : commonStatus === 5 ? (
                        <ButtonAdd
                            menus={[
                                {
                                    key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
                                    label: t('exchange'),
                                    onClick: () => {
                                        handleSaveExchange();
                                    },
                                },
                            ]}
                            onClick={() => {
                                handleSaveApprove();
                            }}
                            iconLeft={'done-outline'}
                            label={t('approve')!}
                            template='ActionBlueOutline'
                        />
                    ) : null}
                </>
            ) : (
                <>
                    {/* ... (existing code) */}
                </>
            )}
            {dataSort && (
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
                    <button className='space-x-1 flex items-center'>
                        <ButtonIcon icon='sort-outline' size='small' />
                        <span className='text-lmd font-medium'>
                            {dataSort?.find((x) => x.key === filter.sort)?.label}
                        </span>
                        <IconBase icon='arrowdown' size={'16px'} />
                    </button>
                </Dropdown>
            )}
            <ButtonIcon
                icon={isShowFilter ? 'filter' : 'filter-outline'}
                size='small'
                onClick={() => {
                    setShowFilter(!isShowFilter);
                }}
            />
        </div>
        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                setCloseModal(false);
            }}
            className='ant-mass-deny-order'
        >
            <ModalMultiRefuse onCloseModal={(value) => setCloseModal(value)} />
        </Modal>
    </div>
}