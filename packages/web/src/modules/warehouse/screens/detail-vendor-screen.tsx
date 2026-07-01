import { VendorDetailProvider } from "core-modules"
import { useParams } from "react-router-dom"
import { DashboardVendorDetail, InformationVendorDetail, TabContentVendorDetail } from "../components/detail-vendor"
import { DetailVendorHeader } from "../components/detail-vendor/detail-vendor-header"

export const DetailVendorScreen = () => {
    const { id } = useParams();
    return (
        <div className='w-full h-full flex flex-col overflow-y-auto'>
            <VendorDetailProvider vendorId={Number(id)}>
                <DetailVendorHeader />
                <InformationVendorDetail />
                <DashboardVendorDetail />
                <TabContentVendorDetail />
            </VendorDetailProvider>
        </div>
    )
}