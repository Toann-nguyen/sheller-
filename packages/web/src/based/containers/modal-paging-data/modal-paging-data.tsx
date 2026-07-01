import { Modal } from "antd";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, ButtonIcon } from "web-components";
import "./modal-paging-data.css";

interface Iprops {
    data: any[]
    onConfirm?: (item: any) => void
    id?: number | string
    itemRow: (item: any, index: any, dataSelect?: any) => React.ReactNode
    headerLabel: string
    toolbarLabel: string
}

export const ModalPagingData = forwardRef(({ data, onConfirm, itemRow, id, headerLabel, toolbarLabel }: Iprops, ref) => {
    const [dataView, setDataView] = useState<any[]>([])
    const [dataSelect, setDataSelect] = useState<any>()
    const [t, i18n, ready] = useTranslation("common");
    const [openModal, setOpenModal] = useState<boolean>(false)

    const indexPageRef = useRef<number>(1);
    const pageSizeRef = useRef<number>(10);
    const total = data.length;

    const onOpenModal = () => {
        setOpenModal(true)
    }
    const onCloseModal = () => {
        setOpenModal(false)
    }

    useImperativeHandle(ref, () => ({
        open: onOpenModal,
        close: onCloseModal,
    }))

    const onConfirmItem = () => {
        onConfirm && onConfirm(dataSelect)
        onCloseModal()
    }

    const fetchLocal = async () => {
        const start = (indexPageRef.current - 1) * pageSizeRef.current;
        const end = indexPageRef.current * pageSizeRef.current;
        const dataTemp = data.slice(start, end)
        setDataView(dataTemp)
    }

    const onPrev = useCallback(async () => {
        if (indexPageRef.current === 1) return;
        indexPageRef.current--;
        await fetchLocal()
    }, [])

    const onNext = useCallback(async () => {
        if (indexPageRef.current * pageSizeRef.current >= total) return;
        indexPageRef.current++;
        await fetchLocal()
    }, [])

    useEffect(() => {
        if (id) {
            let item = data.find((item) => item.id as any == id)
            setDataSelect(item)
        }
    }, [id])

    useEffect(() => {
        if (data) {
            fetchLocal()
        }
    }, [data])

    return (
        <Modal
            className='ant-modal-paging-data'
            style={{ top: "5vh", padding: 0, paddingLeft: "15%", paddingRight: "12%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null} open={openModal} >
            <div className="flex flex-col w-full h-full">
                <div className="flex flex-row border-t border-gray-100 justify-between items-center p-2">
                    <span className="font-medium text-llg">{headerLabel}</span>
                    <ButtonIcon
                        size="xs"
                        icon="close-outline"
                        onClick={onCloseModal}
                    />
                </div>
                <div className="h-[32px] w-full bg-gray-50 flex-none px-3 flex justify-between items-center">
                    <div className="flex flex-row space-x-2 items-center w-full">
                        <div className="flex flex-row items-center justify-end w-full">
                            <span className="text-xs mr-2 text-gray-700">{indexPageRef.current}-{indexPageRef.current * pageSizeRef.current} {t('of')} {total} {toolbarLabel}</span>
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
                        </div>
                    </div>
                </div>
                <div className="flex flex-col h-full overflow-y-auto">
                    {dataView && dataView.length > 0 && dataView.map((item, index) =>
                        <div
                            onClick={() => setDataSelect(item)}
                            className='flex flex-row w-full' key={index}>
                            {itemRow(item, index, dataSelect)}
                        </div>
                    )}
                    {
                        dataView && dataView.length == 0 &&
                        <div className='w-full h-full flex flex-col justify-center items-center'>
                            <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                            <span className='text-gray-300'>{t("data_not_found")}</span>
                        </div>
                    }
                </div>
                <div className="flex flex-row border-t border-gray-100 space-x-2 justify-end p-2.5">
                    <ButtonBase
                        template="ActionBase"
                        label={t("close") || ""}
                        size="small"
                        onClick={onCloseModal}
                    />
                    {onConfirm && <ButtonBase
                        template="ActionBlue"
                        label={t("apply") || ""}
                        size="small"
                        iconLeft="checkmark-outline"
                        onClick={() => onConfirmItem()}
                    />}
                </div>
            </div>
        </Modal >
    )
})
