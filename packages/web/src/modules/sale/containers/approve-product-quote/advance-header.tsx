import { Dropdown, Modal } from "antd";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE } from "core-model";
import { useApproveProductQuoteContext } from "core-modules";
import { ProductQuoteAPI } from "core-server";
import debounce from "debounce";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonIcon, IconBase, Toast } from "web-components";
import { IItemSort } from "web-container";
import { ModalMultiRefuse } from "./modal-multi-refuse/modal-multi-refuse";

interface IProps {
    dataSort?: IItemSort[];
}
export const ApproveProductQuoteAdvanceSort = ({ dataSort }: IProps) => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const [closeModal, setCloseModal] = useState(false);
    const {
        isShowFilter,
        setShowFilter,
        onRefresh,
        dataSelect,
        setDataSelect,
        filter
    } = useApproveProductQuoteContext()

    const handleSaveApprove = async () => {
        const reQuestApprove = dataSelect.map((item) => item.id);
        let params = {
            ids: reQuestApprove,
            approval_status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED
        }
        showLoading()
        let res = await ProductQuoteAPI.approveProductQuote(params);
        if (res.Status) {
            setDataSelect([])
            onRefresh()
            Toast(res.Message || "", 'success');
        } else {
            Toast(res.Message || "", 'error')
        }
        hideLoading()
    }


    return <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
        <div className='border border-gray-100 px-3 w-1/2 my-1.5 ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded ' >
            <IconBase icon='search-outline' size={'16px'} />
            <input
                className='w-full text-md ml-2 bg-transparent outline-none border-0'
                placeholder={t("search") || ""}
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
            {dataSelect.length > 0 && (
                <ButtonAdd
                    menus={[
                        {
                            icon: <IconBase icon='close-outline' size={'16px'} />,
                            key: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT,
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
            )
            }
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
                    }} >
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
            className='ant-muti-refuse-quote-price'>
            <ModalMultiRefuse onCloseModal={(value) => setCloseModal(value)} />
        </Modal>
    </div>
}