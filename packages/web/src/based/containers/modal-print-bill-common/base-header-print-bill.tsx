import { Modal } from 'antd';
import { useWarehosuePrintBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import React, { useRef } from 'react';
import { IconBase } from 'web-components';
import { PrintFooter } from './print-footer';
import "./print-modal.css";
import "./print-warehouse.css";
import { ViewSettingHeader } from './view-setting-header';

export interface DataPrintHeaderSetting {
    title: string
    list: { title: string, key: string }[]
}

interface IProps<T, F> {
    openModal?: boolean
    onCloseModal: (value: boolean) => void;
    header: React.ReactNode
    printBillContent?: React.ReactNode
    dataPrintSetting?: DataPrintHeaderSetting[];
    title?: string
}

export const PrintHeaderModalComon = observer(<T, F>(props: IProps<T, F>) => {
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
            <div className=' w-full h-full flex flex-col '>
                <div className=' border-b   p-4 w-full flex flex-row justify-between'>
                    <span className=" text-black text-lg font-medium">{props.title}</span>
                    <button onClick={() => props.onCloseModal(false)} >
                        <IconBase icon='close-outline' size='20px' />
                    </button>
                </div>
                <div className='h-full w-full flex flex-row border-none overflow-y-auto '>
                    <div className='w-full h-full overflow-y-auto  flex justify-center  bg-gray-50  '>
                        <div className='w-2/3'>
                            <div className='w-[210mn] aspect-[210/297] ' ref={componentRef}>
                                <table className=" w-full h-full bg-white border-collapse border-0 ">                                    <thead>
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
                                            <td className="p-0">
                                                <div className="w-full h-full ">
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
                        </div>
                    </div>

                    <ViewSettingHeader dataPrintSeting={props.dataPrintSetting || []} refObject={componentRef} onCloseModal={props.onCloseModal} />
                </div>
            </div>
        </Modal >
    )
});
