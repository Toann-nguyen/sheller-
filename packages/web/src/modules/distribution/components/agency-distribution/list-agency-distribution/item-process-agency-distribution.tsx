import { Dropdown, Menu } from "antd";
import { AGENCY_DISTRIBUTION_TYPE, AgencyDistributionListModel } from "core-model";
import { useManagementAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase, Toast } from "src/based/components/common";
import { ImageView } from "src/based/components/custom";
import { Colors } from "web-assets";


interface IProps {
    item: AgencyDistributionListModel;
    type?: AGENCY_DISTRIBUTION_TYPE;
}

export const ItemProcessAgencyDistribution = observer(({ item, type }: IProps) => {
    const [t] = useTranslation('distribution-agency');
    const { isCreateOrUpdate, setCreateOrUpdate, setItemUpdate } = useManagementAgencyDistributionContext();
    const handleUpdate = () => {
        setItemUpdate(item)
        setCreateOrUpdate(true);
    }
    const handleCancel = () => {
        // setCreateOrUpdate(false);
        Toast("Đã hủy bỏ mời làm đại lý/phân phối", 'success');
    }
    const menu = (
        <Menu className="w-[120px]">
            <Menu.Item key="1" onClick={handleUpdate}>
                {t('update')}
            </Menu.Item>
            <Menu.Item key="2" onClick={handleCancel}>
                {t('cancel')}
            </Menu.Item>
        </Menu>
    );
    return (
        <div className="flex items-start justify-between w-full">
            <div className="flex p-3">
                <div className="w-[106px] h-[60px] p-[14px] mr-3 border border-gray-100">
                    <ImageView src="/images/ows.png" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                    <div className="flex gap-[6px] text-llg text-gray-900 font-medium">
                        <span>(0106721234 | 1001212)</span>
                        <span>Công ty cổ phần OWS Việt Nam</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-700">
                        <IconBase icon="location-outline" size={16} />
                        <span>Số 28, đường Hoàng Mai, Tổ 33, Phường Hoàng Văn Thụ, Quận Hoàng Mai, Thành phố Hà Nội, Việt Nam</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-700">
                        <IconBase icon="vali-outline" size={16} />
                        <span>Nguyễn Doãn Minh Giang</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end justify-between h-full">
                <div className="flex items-center text-gray-500 mt-[10px]">
                    <IconBase icon="product-outline" size={20} color={Colors.gray[500]} />
                    <span className="ml-1 mr-2 text-gray-500 text-llg">02</span>
                    <span className="bg-blue-50 mr-[6px] text-blue-600 px-2 py-1 rounded-3xl">Nhà phân phối cấp 1</span>

                    {type == AGENCY_DISTRIBUTION_TYPE.PROCESSING ? (<Dropdown overlay={menu} trigger={['click']}>
                        <ButtonIcon icon="more-2" size='xxs' color={Colors.gray[500]} />
                    </Dropdown>) : ""
                    }
                </div>

                <div className="mr-3">
                    <span className="text-gray-500">Lần cuối: 10/03/2023</span>
                </div>

            </div>

        </div>
    )
})