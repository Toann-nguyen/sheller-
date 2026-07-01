import { uuidToColor } from "core-common";
import { AGENCY_DISTRIBUTION_TYPE, AgencyDistributionInformationCompany, AgencyDistributionListModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "src/based/components/common";
import { ButtonAdd, ImageView } from "src/based/components/custom";
import { v4 } from "uuid";
import { Colors } from "web-assets";

interface IProps {
    item: AgencyDistributionListModel;
    type?: AGENCY_DISTRIBUTION_TYPE
}

export const ItemCurrentAgencyDistribution = observer(({ item, type }: IProps) => {
    const [t] = useTranslation('distribution-agency');

    const onReject = () => {

    }

    console.log('item', item)
    return (
        <div className="flex items-start w-full">
            <div className="flex p-3 flex-1">
                <div className="w-[106px] h-[60px] p-[14px] mr-3 border border-gray-100">
                    <ImageView src="/images/ows.png" className="object-cover" />
                </div>
                <div className="flex flex-col">
                    <div className="flex gap-[6px] text-llg text-gray-900 font-medium">
                        {/* <span>({item.tax_code} | {item.ores_id})</span>
                        <span>{item.name}</span> */}
                    </div>
                    <div className="flex items-start gap-1 text-gray-700">
                        <IconBase icon="location-outline" size={16} className="mt-1" />
                        <span>{t('address')} Số 28, đường Hoàng Mai, Tổ 33, Phường Hoàng Văn Thụ, Quận Hoàng Mai, Thành phố Hà Nội, Việt Nam</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-700">
                        <IconBase icon="vali-outline" size={16} />
                        <span>{t('representative')} Nguyễn Doãn Minh Giang</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end justify-between h-full mr-3">
                <div className="flex items-center text-gray-500 mt-[10px]">
                    <IconBase icon="product-outline" size={20} color={Colors.gray[500]} />
                    <span className="ml-1 mr-2 text-gray-500 text-llg">02</span>
                    <span className="bg-blue-50 mr-[6px] text-blue-600 px-2 py-1 rounded-3xl">Nhà phân phối cấp 1</span>
                    <ButtonIcon icon="infor-outline" size='xxs' color={Colors.gray[500]} />
                </div>

                <div className="mb-2">
                    <div style={{ background: uuidToColor(v4()) }} className="flex w-6 h-6 rounded-full text-white flex-none justify-center items-center">
                        <span className="font-medium text-lmd">N</span>
                    </div>
                </div>
            </div>


        </div>
    )
})