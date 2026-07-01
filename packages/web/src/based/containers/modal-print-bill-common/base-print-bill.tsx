import { Modal } from 'antd';
import { useWarehosuePrintBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import React, { useRef } from 'react';
import { PrintFooter } from './print-footer';
import "./print-modal.css";
import "./print-warehouse.css";
import { ViewSetting } from './view-setting';

export interface DataPrintSetting {
    title: string
    list: { title: string, key: string }[]
}

interface IProps<T, F> {
    openModal?: boolean
    onCloseModal: (value: boolean) => void;
    header: React.ReactNode
    printBillContent: React.ReactNode
    dataPrintSetting?: DataPrintSetting[]
}

export const PrintModalComon = observer(<T, F>(props: IProps<T, F>) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const componentRef = useRef<any>();
    return (
        <Modal
            className='print-bill-modal'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null} open={props.openModal} >
            <div className='h-full w-full flex flex-row border-none'>
                <div className='flex-[3] h-full relative border-none overflow-y-auto border-t-1 border-gray-500' ref={componentRef}>
                    <table className="w-full h-full border-collapse border-0 ">
                        <thead>
                            <tr>
                                <td className='p-0'>
                                    <div className="w-full mb-4">
                                        {props.header && props.header}
                                    </div>
                                </td>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div className="w-full h-full pb-10">
                                        {props.printBillContent && props.printBillContent}
                                    </div>
                                </td>
                            </tr>
                        </tbody>

                        <tfoot>
                            <tr>
                                <td>
                                    <div className="w-full">
                                        <div className="h-[90px] bill-export-footer--real"></div>
                                        {dataPrint.is_display_footer && <div className="w-full bill-export-footer--fake"> <PrintFooter /></div>}
                                    </div>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                    <div className="bill-export-footer--real fixed bottom-0 w-full"> {dataPrint.is_display_footer && <PrintFooter />}</div>
                </div>
                <ViewSetting dataPrintSeting={props.dataPrintSetting || []} refObject={componentRef} onCloseModal={props.onCloseModal} />
            </div>
        </Modal >
    )
});
