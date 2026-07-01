import { useVendorDetailContext } from "core-modules";
import { useTranslation } from "react-i18next";
import { EmptyListBussinessInVendor } from "src/modules/warehouse/components/detail-vendor/bussiness-vendor-detail/empty-list-bussiness-in-vendor";
import { ItemBussinessInVendor } from "src/modules/warehouse/components/detail-vendor/bussiness-vendor-detail/item-bussiness-in-vendor";
import { TitleListBussinessInVendor } from "src/modules/warehouse/components/detail-vendor/bussiness-vendor-detail/title-list-bussiness-in-vendor";

interface IProps {
    context: any
}

export const ListBussinessInVendor = ({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { data } = useVendorDetailContext();
    const dataIndustry = data?.industry ?? []

    return <div className="w-full h-full overflow-y-auto">
        <TitleListBussinessInVendor />
        {dataIndustry.length === 0 ?
            <EmptyListBussinessInVendor />
            :
            dataIndustry?.map((item, index) =>
                <ItemBussinessInVendor item={item} index={index} />
            )
        }
    </div>
}
