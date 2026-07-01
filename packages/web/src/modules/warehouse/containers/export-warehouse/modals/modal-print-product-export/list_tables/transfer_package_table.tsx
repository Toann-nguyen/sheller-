import classNames from "classnames"
import { useCreateExportWarehousesContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"

export const TransferPackageTable = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()

    return (
        <table className="w-full ">
            <thead >
                <tr>
                    <td>
                        <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-r-[0px] border-gray-400",
                        )}>
                            <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                <span className="text-xs font-medium text-black">STT</span>
                            </div>
                            <div className="w-4/12 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                <span className="text-xs font-medium text-black">{tCreate('package')}</span>
                            </div>
                            <div className="w-4/12 h-full flex justify-center items-center border-r border-gray-400">
                                <span className="text-xs font-medium text-black">{tCreate('type_packing')}</span>
                            </div>
                            <div className="w-4/12 h-full flex justify-center items-center border-r border-gray-400">
                                <span className="text-xs font-medium text-black">{tCreate('mass')}</span>
                            </div>
                        </div>
                    </td>
                </tr>

            </thead>
            <tbody className="w-full">
                <tr>
                    <td>
                        <div className="w-full">
                            {data.dataToPrintPackageInExportTransfer?.map((item, index) =>
                                <div key={index} className="w-full h-full break-inside-avoid">
                                    <div className="w-full h-full flex flex-row justify-between border-[1px] border-r-[0px] border-t-[0px] border-gray-400">
                                        <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                            <span className="text-xs text-black">{index + 1}</span>
                                        </div>
                                        <div className="w-4/12 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                            <span className="text-xs text-black">{item.code}</span>
                                            <span className="text-xs text-black">{tCreate("order")}: #{item.order_info?.code}</span>
                                        </div>
                                        <div className="w-4/12 py-[6px] px-2 flex flex-col justify-center items-center border-r border-gray-400">
                                            <span className="text-xs text-black">{item.specification_name} {item.material_name}</span>
                                            <span className="text-xs text-black break-all">{item?.long}x{item?.width}x{item?.height}</span>
                                        </div>
                                        <div className="w-4/12 py-[6px] flex justify-center items-center border-r border-gray-400">
                                            <span className="text-xs text-black px-1">{item.weight}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </td>
                </tr>

            </tbody>

        </table>
    )
})