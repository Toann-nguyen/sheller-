import { Modal, Spin } from "antd";
import { SocialPlatform } from "core-model";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, CheckMark, IconBase, ItemChipRounded } from "web-components";
import './modal-preview-source.css';

interface IProps {
    onSelect?: (item: SocialPlatform[]) => void;
    exitSource?: SocialPlatform[];
}

export const ModalPreviewSource = observer(forwardRef(({ onSelect, exitSource }: IProps, ref) => {
    const [t] = useTranslation('contact', { keyPrefix: 'modal_lead_source' })
    const [open, setOpen] = useState<boolean>(false)
    const [fetchingData, setFetchingData] = useState<boolean>(false)
    const [data, setData] = useState<SocialPlatform[]>([])
    const [keyword, setKeyword] = useState<string>('')
    const [itemSelects, setitemSelects] = useState<SocialPlatform[]>([])

    const handleCloseModal = async (e) => {
        e.preventDefault()
        setOpen(false)
    }

    const onClear = () => {
        setitemSelects([])
    }

    const dataSearchLocal = useMemo(() => {
        if (keyword === '') return data
        return data.filter(item => item.name?.toLowerCase().includes(keyword.toLowerCase()))
    }, [keyword, data])

    const fetchData = async () => {
        setFetchingData(true);
        let res = await ContactAPI.listLeadSource();
        if (res.Status) {
            setData(res.Data.data);
        }
        setFetchingData(false);
    };
    
    useImperativeHandle(ref, () => ({
        open: () => {
            setOpen(true)
            setitemSelects(exitSource || [])
            fetchData()
        }
    }));

    const handleConfirmSeleted = () => {
        onSelect && onSelect(itemSelects)
        onClear()
        setOpen(false)
    }

    return (
        <Modal
            closable={false}
            open={open}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="modal-preview-source"
        >
            <div className='flex flex-col w-full h-full ' onClick={e => e.stopPropagation()}>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t("preview_source")}</span>
                    <div onClick={(e) => handleCloseModal(e)}>
                        <IconBase icon='active' className="cursor-pointer" size='18' color={Colors.black} />
                    </div>
                </div>
                <div className="flex flex-row justify-between px-4 py-3 border-b border-gray-100">
                    <div className="flex w-1/2 rounded-full flex-row items-center border border-gray-100 p-2">
                        <IconBase icon='search-outline' size={16} color={Colors.gray[500]} />
                        <input
                            type="text"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            placeholder={t("enter_name") || ""}
                            className="w-full ml-2 outline-none"
                        />
                    </div>
                </div>
                <div className="w-full h-full flex flex-col bg-white text-lmd overflow-y-auto text-gray-700">
                    {!fetchingData && data.length > 0 && <div className=" flex flex-col ">

                        <div className="flex flex-col ">
                            {dataSearchLocal?.map((item, index) => (
                                <div key={index} className="flex flex-row py-1.5 px-4 hover:bg-gray-50 justify-between items-center p-3 border-b border-gray-100">
                                    <div className="w-1/2">
                                        <ItemChipRounded
                                            checked={itemSelects.find(i => i.id === item.id) ? true : false}
                                            showImage={true}
                                            imageId={item.logo_image_id}
                                            onRemoveChip={() => { }}
                                            label={item.name || ""}
                                        />
                                    </div>
                                    <div className="flex justify-between items-center w-1/2">
                                        <span className="flex-1">{item.code}</span>
                                        <div className="flex-1 flex justify-end">
                                            <CheckMark
                                                primary
                                                iconVariant="outline"
                                                checked={itemSelects.find(i => i.id === item.id) ? true : false}
                                                onChange={() => {
                                                    if (itemSelects.find(i => i.id === item.id)) {
                                                        setitemSelects(itemSelects.filter(i => i.id != item.id))
                                                    } else {
                                                        setitemSelects([...itemSelects, item])
                                                    }
                                                }
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>}
                    {fetchingData && <div className="w-full h-full flex flex-col items-center justify-center ">
                        <Spin />
                    </div>}
                    {!fetchingData && data.length == 0 && <div className="w-full h-full flex flex-col items-center justify-center ">
                        <span>{t("data_not_found")}</span>
                    </div>}

                </div>
                <div className="flex justify-end items-center gap-3 px-3 py-2.5 border-t border-gray-100">
                    <ButtonBase
                        label={t("cancel")!}
                        size='xs'
                        template='ActionBase'
                        onClick={(e) => {
                            handleCloseModal(e)
                        }}
                    />
                    <ButtonBase
                        label={t("confirm")!}
                        iconLeft='complete'
                        size='small'
                        template='ActionBlue'
                        onClick={(e) => {
                            handleConfirmSeleted()
                        }}
                    />
                </div>
            </div>
        </Modal>
    )
}));

