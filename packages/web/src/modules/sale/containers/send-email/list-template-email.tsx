import { Modal } from "antd";
import { useSendEmailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { CreateTemplateEmail } from "./create-email-modal/create-email-modal";

export const ListTemplateEmailContainer = observer(() => {
    const [t] = useTranslation('contact', { keyPrefix: 'template_email' });
    const { dataEmail, listEmail, setItemUpdate } = useSendEmailContext();
    const [search, setSearch] = useState<string>('');
    const [closeArrow, setCloseArrow] = useState(false);
    const [closeModal, onCloseModal] = useState(false);

    const onUpdate = (item) => {
        setItemUpdate(item);
        onCloseModal(true);
    }
    const DataSort = listEmail.filter(item => item.name!.includes(search));


    return (
        <div className={` ${!closeArrow ? "w-[631px]" : "w-[50px]"}  h-full border-r `}>
            {!closeArrow ? <div className=" w-full flex flex-col">
                <div className=" flex flex-row px-3 py-2.5 border-b ">
                    <div className=" px-3 py-1 flex flex-row items-center space-x-1 border-b w-full">
                        <IconBase icon="search-outline" size={"15px"} />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            type="text"
                            placeholder={t("name")!}
                            className="w-full outline-none" />
                    </div>
                    <button onClick={() => setCloseArrow(true)} className=" pl-2.5">
                        {closeArrow ?
                            <IconBase icon="arrowleft" size={"20px"} /> :
                            <IconBase icon="arrowright" size={"20px"} />}
                    </button>
                </div>
                <div className=" w-full h-[200px] overflow-y-auto">
                    {DataSort.map((item, index) => (
                        <div className={` group2 border-b px-3 py-1.5 hover:bg-gray-50 flex justify-between ${dataEmail!.selected_preview?.id == item.id && " bg-blue-50"}`} key={index}>
                            <span className="text-md font-medium ">{item.name}</span>
                            <button className=" space-x-4 group2-hover:visible group2-focus-within:visible invisible">
                                <button onClick={() => dataEmail!.selected_preview = item}>
                                    <IconBase icon="show-outline" size={16} color={Colors.gray[500]} />
                                </button>
                                <button onClick={() => onUpdate(item)}>
                                    <IconBase icon="edit-outline" size={16} color={Colors.gray[500]} />
                                </button>
                            </button>
                        </div>))}
                    {listEmail.length === 0 &&
                        <div className=" w-full h-full flex flex-col items-center justify-center">
                            <IconBase icon="mail-outline" size={"40px"} color={Colors.gray[400]} />
                            <span className="text-lg  text-gray-400">{t("not_template_email")}</span>
                            <button
                                onClick={() => { onCloseModal(true); }}
                                className="text-blue-400 font-medium">{t("create_template_email")}</button>
                        </div>
                    }
                </div>

            </div> :
                <button onClick={() => setCloseArrow(false)} className=" p-3 w-full border-b">
                    <IconBase icon="arrowright" size={"20px"} />
                </button>}

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-content-modal'
            >
                <CreateTemplateEmail onCloseModal={onCloseModal} />
            </Modal>
        </div>
    )
})
