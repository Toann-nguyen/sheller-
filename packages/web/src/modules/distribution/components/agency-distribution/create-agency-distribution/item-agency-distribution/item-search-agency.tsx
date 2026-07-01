import { uuidToColor } from "core-common"
import { AgencyDistributionInformationCompany, AgencyDistributionListModel } from "core-model"
import { useCreateAgencyDistributionContext } from "core-modules"
import { observer } from "mobx-react"
import { ImageView } from "src/based/components/custom"
import { v4 } from "uuid"
import { Colors } from "web-assets"
import { ButtonIcon, IconBase } from "web-components"

interface IProps {
    item?: AgencyDistributionInformationCompany;
    step?: number;
}

export const ItemSearchAgency = observer(({
    item,
    step,
}: IProps) => {
    const {isChooseAgency, setIsChooseAgency} = useCreateAgencyDistributionContext()
    return (
        <div className={`flex p-3 items-start border border-gray-100 ${isChooseAgency || step == 2 ? 'bg-blue-25' : ''}`}>
            <div className="w-[106px] h-[60px] p-[14px] mr-3 border border-gray-100">
                <ImageView src="/images/ows.png" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col">
                <div className="flex gap-[6px] text-llg text-gray-900 font-medium">
                    <span>({item?.tax_code} | {item?.ores_id})</span>
                    <span>{item?.name}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-700">
                    <IconBase icon="location-outline" size={16} />
                    <span>{item?.address}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-700">
                    <IconBase icon="vali-outline" size={16} />
                    <span>{item?.representative}</span>
                </div>
            </div>
            <div className="flex flex-col items-end justify-center">
                <ButtonIcon icon={isChooseAgency ? 'verified-outline' : 'round'}
                    size="xxs"
                    color={Colors.gray[500]}
                    onClick={() => setIsChooseAgency(!isChooseAgency)} />
                <div className="flex items-center mt-5">
                    <div className="flex items-center gap-1 rounded-l-sm px-2 py-1 bg-gray-50 border-r border-gray-400">
                        <IconBase icon="takecare-outline" size={20} color={Colors.gray[700]} />
                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                    </div>

                    <div className="flex items-center gap-1 rounded-l-sm px-2 py-1">
                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                        <div style={{ background: uuidToColor(v4()) }} className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-lmd">N</span>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    )
})