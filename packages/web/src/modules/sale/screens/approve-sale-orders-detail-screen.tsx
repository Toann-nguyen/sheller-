import { DetailOrderV3Provider, SaleOrdersProvider } from "core-modules"
import { observer } from "mobx-react"
import { useParams } from "react-router-dom"
import { HeaderApproveSaleOrdersDetail } from "../components/approve-sale-orders/header-approve-sale-orders-detail"
import { SaleOrdersDetail } from "./sale-orders-detail"

export const ApproveSaleOrdersDetailScreen = observer(() => {
  const { id } = useParams<{ id: string }>()
  return (
    <SaleOrdersProvider>
      <DetailOrderV3Provider id={id || ''}>
        <Content id={id} />
      </DetailOrderV3Provider>
    </SaleOrdersProvider>
  )
})

const Content = ({ id }) => {
  return (
    <div className="w-full h-full overflow-y-auto">
      <HeaderApproveSaleOrdersDetail />
      <SaleOrdersDetail isDetailScreen={true} id={id} />
    </div>
  )
}
