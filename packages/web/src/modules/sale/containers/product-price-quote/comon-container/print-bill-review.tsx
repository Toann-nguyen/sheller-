import { useWarehosuePrintBillContext } from "core-modules"
import { observer } from "mobx-react"
import React, { forwardRef } from "react"
import { PrintFooter } from "src/based/containers/modal-print-bill-common/print-footer"

interface IProps {
    header: React.ReactNode
    printBillContent: React.ReactNode
}

export const PrintBillReView = observer(forwardRef((props: IProps, ref: any) => {
    const { dataPrint } = useWarehosuePrintBillContext()

    return (
        <div>
            <div className='flex-[3] h-full relative border-none overflow-y-auto border-t-1 border-gray-500 bg-white' ref={ref}>
                <table className="w-full border-collapse border-0 ">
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
                                    {dataPrint.is_display_footer && <div className="w-full bill-export-footer--fake"> <PrintFooter /></div>}
                                </div>
                            </td>
                        </tr>
                    </tfoot>
                </table>
                <div className="bill-export-footer--real fixed bottom-0 w-full"> {dataPrint.is_display_footer && <PrintFooter />}</div>
            </div>
        </div>
    )
}))
