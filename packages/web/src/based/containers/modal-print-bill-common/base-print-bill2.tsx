import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { useAdvanceMoneyPrintBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import React, { useRef } from 'react';
import "./base-print-bill2.css";
import { PrintFooter2 } from './print-footer2';
import "./print-warehouse.css";
import { ViewSetting2 } from './view-setting2';

export interface DataPrintSetting {
    title: string
    list: { title: string, key: string }[]
}

interface IProps<T, F> {
    label: string
    openModal?: boolean
    onCloseModal: (value: boolean) => void;
    header: React.ReactNode
    printBillContent: React.ReactNode
    dataPrintSetting?: DataPrintSetting[],
    dataTab?: { key: number, label: string }[],
    activeIndex?: number
    setActiveIndex?: (value: number) => void
}

export const PrintModalComon2 = observer(<T, F>(props: IProps<T, F>) => {
    const { dataPrint } = useAdvanceMoneyPrintBillContext()
    const componentRef = useRef<any>();
    return (
        <Modal
            className='print-bill-modal2'
            style={{ top: "5vh", padding: 0 }}
            bodyStyle={{ height: "600px", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null} open={props.openModal} >
            <div className='h-full w-full flex flex-row border-none'>
                <div className='flex-[3] w-[595px] relative border-none border-t-1 border-gray-500'>
                    <div className='h-[52px] p-4 border-b border-gray-100'>
                        <span className='text-llg text-black font-medium'>
                            {props.label}
                        </span>
                    </div>
                    {props?.dataTab && props?.dataTab.length > 0 && (
                        <Tabs
                            hideAdd
                            style={{ minHeight: 0 }}
                            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                            onChange={(index) => {
                                if (props?.setActiveIndex) {
                                    props.setActiveIndex(Number(index));
                                }
                            }}
                            renderTabBar={() =>
                                <div className="flex flex-row items-center border-b border-gray-100">
                                    {props?.dataTab?.map((item, index) =>
                                        <button
                                            key={String(item.key)}
                                            className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === props?.activeIndex })}
                                            onClick={(e) => {
                                                if (props?.setActiveIndex) {
                                                    props?.setActiveIndex(item.key)
                                                }
                                                e.stopPropagation()
                                            }}>
                                            <div className={classNames("space-y-3 px-4 py-2 flex flex-col justify-center items-center font-medium text-llg", { "text-blue-600": item.key === props?.activeIndex }, { "text-gray-500": item.key !== props?.activeIndex })}>
                                                <span className="w-full  flex flex-col justify-center">{item.label}</span>
                                            </div>
                                        </button>
                                    )}
                                </div>
                            }
                            activeKey={String(props?.activeIndex)}
                            moreIcon={false}
                        >
                            {props?.dataTab?.map((item, index) =>
                                <Tabs.TabPane className='' key={String(item.key)}>
                                    <PrintModalContent
                                        header={props.header}
                                        printBillContent={props.printBillContent}
                                        componentRef={componentRef}
                                        dataPrint={dataPrint}
                                    />

                                </Tabs.TabPane>
                            )}
                        </Tabs>
                    )}
                    {!props?.dataTab &&
                        <PrintModalContent
                            header={props.header}
                            printBillContent={props.printBillContent}
                            componentRef={componentRef}
                            dataPrint={dataPrint}
                        />
                    }
                </div>
                <ViewSetting2 dataPrintSeting={props.dataPrintSetting || []} refObject={componentRef} onCloseModal={props.onCloseModal} />
            </div>
        </Modal >
    )
});


interface IProps2<T, F> {
    header: React.ReactNode
    printBillContent: React.ReactNode
    componentRef: React.MutableRefObject<any>
    dataPrint: any
}

const PrintModalContent = (<T, F>(props: IProps2<T, F>) => {
    return (
        <div className="pt-5 px-[68px] w-[595px] h-[calc(100%-54px)] overflow-y-auto bg-gray-50 " >
            <div className="w-full h-full" ref={props?.componentRef}>
                <table className="w-full border-collapse border-0 bg-white">
                    <thead>
                        <tr>
                            <td className='p-0'>
                                <div className="w-full">
                                    {props.header && props.header}
                                </div>
                            </td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div className="w-full">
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
                                    {props?.dataPrint.is_display_footer && <div className="w-full bill-export-footer--fake"> <PrintFooter2 /></div>}
                                </div>
                            </td>
                        </tr>
                    </tfoot>
                </table>
                <div className="bill-export-footer--real fixed bottom-0 w-full"> {props?.dataPrint.is_display_footer && <PrintFooter2 />}</div>
            </div>
        </div>
    )
})
