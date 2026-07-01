import { Modal } from "antd";
import { StatusAdvance } from "core-assets";
import { CreateTemplateRFIDProvider, FilterListTemplateRFIDType, ListTemplateRFIDContext, ListTemplateRFIDProvider, useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { IconBase } from "web-components";
import { CreateTemplateRFID } from "./create-template-rfid";
import { HeaderTemplateRFID } from "./header-template-rfid";
import { ItemTemplateRFID } from "./item-template-rfid";
import './modal-template-rfid.css';
interface IProps {
    callBack: () => void;
}
export const ModalTemplateRFID = observer(forwardRef(({ callBack }: IProps, ref) => {
    const { data } = useCreateRFIDContext();
    const [t] = useTranslation("tag-rfid", { keyPrefix: "modal_template" });
    const [isOpen, setOpen] = useState<boolean>(false);
    const open = () => {
        setOpen(true);
    }

    const close = () => {
        setOpen(false);
        callBack()
    }

    useImperativeHandle(ref, () => ({
        open,
        close,
    }));

    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        }
    ];

    return <Modal open={isOpen}
        closeIcon={null}
        footer={null}
        closable={false}
        className="modal-template-rfid"
    >
        <div className="flex flex-col min-h-0">
            <div className="px-3 py-2 border-b flex flex-row items-center justify-between">
                <span className="text-llg">{t("name")}</span>
                <button onClick={() => close()}>
                    <IconBase icon="close-outline" size={16} />
                </button>
            </div>
            <div className="h-[500px] flex flex-col overflow-y-auto">
                <ListTemplateRFIDProvider>
                    <BaseList2<any, FilterListTemplateRFIDType>
                        header={<HeaderTemplateRFID context={ListTemplateRFIDContext} />}
                        create={
                            <CreateTemplateRFIDProvider context={ListTemplateRFIDContext}>
                                <CreateTemplateRFID context={ListTemplateRFIDContext} />
                            </CreateTemplateRFIDProvider>
                        }
                        renderItem={(item, index) => <ItemTemplateRFID item={item} key={index}
                            context={ListTemplateRFIDContext}
                        />}
                        context={ListTemplateRFIDContext}
                        label={t('template') || ''}
                        dataSort={dataSort}
                        deleteMulti={true}
                    />
                </ListTemplateRFIDProvider>
            </div>
        </div>
    </Modal>
}))