import { Modal } from 'antd';
import { CreateContractsModel } from 'core-server';
import { HtmlEditor } from 'devextreme-react';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useReactToPrint } from 'react-to-print';
import { ButtonBase, ButtonIcon } from 'web-components';
import { MApingFactoryCreateContent, mapingTemplateView } from './convert-html-content';
import "./modal-preview-contract.css";

interface IProps {
    viewCase: "create_view" | "template_view"
    dataMaping: CreateContractsModel | any
    htmlContent: string
    openModal?: boolean
    onCloseModal: (value: boolean) => void;
}

export const ModalPreviewContract = observer(forwardRef((props: IProps, ref) => {
    const [t,] = useTranslation("contracts");
    const componentRef = useRef<any>();
    const handlePrintContract = useReactToPrint({
        pageStyle: `@media print {
            @page { size: A4; }
            .dx-quill-container ql-container ql-disabled{
                border: none;
            }
         }`,
        content: () => componentRef.current
    })

    const HtmlAfterConvert = () => {
        if (props.viewCase == "create_view") {
            return (MApingFactoryCreateContent(props.htmlContent, props.dataMaping))
        }
        if (props.viewCase == "template_view") {
            return (mapingTemplateView(props.htmlContent, props.dataMaping))
        }
        return ""
    }

    useImperativeHandle(ref, () => ({
        componentRef
    }))

    return (
        <Modal
            className='modal-preview-contract'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null} open={props.openModal} >
            <div className='h-full w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("quick_view")}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => props.onCloseModal(false)}
                    />
                </div>
                <div className='w-full h-full overflow-hidden flex flex-row bg-gray-50 justify-center'>
                    <div className='h-full w-2/3 bg-white'>
                        <HtmlEditor

                            className='w-full h-full overflow-hidden'
                            readOnly
                            ref={componentRef}
                            value={HtmlAfterConvert()}
                        />
                    </div>
                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    <ButtonBase
                        label={t("close")!}
                        onClick={() => props.onCloseModal(false)}
                        size="xs"
                    />
                    <ButtonBase
                        label={t("print_immediately")!}
                        template="ActionBlueOutline"
                        iconLeft="printer-outline"
                        onClick={() => {
                            handlePrintContract()
                        }}
                        size="xs" />
                </div>
            </div>
        </Modal >
    )
}));
