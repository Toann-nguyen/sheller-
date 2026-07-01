import { observer } from "mobx-react";
import React, { useEffect } from "react";
import { ContractAPI, ITax } from "../../../based/servers";
import { ContractsModel, ProductContractSimpleDetail } from "../../../models";


export const ContractDetailsContext = React.createContext<ContractsModel>(new ContractsModel());

export const useContractDetailsContext = () => React.useContext(ContractDetailsContext)
interface IProviderProps {
    children: React.ReactNode
    contractId: number | string
}

const ContractDetailsProvider = observer(({ children, contractId }: IProviderProps) => {
    const [dataDetail, setDataDetail] = React.useState<ContractsModel>(new ContractsModel());

    const getDetailContract = async () => {
        let resApi = await ContractAPI.getContractDetail(contractId)
        if (resApi.Status) {
            let dataMap = Object.assign(new ContractsModel(), resApi.Data.data)
            dataMap.products = resApi.Data.data.products.map(el => {
                let newProduct = Object.assign(new ProductContractSimpleDetail(), el)
                newProduct.taxes = el.taxes.map(tax => {
                    let newTax = Object.assign(new ITax(), tax)
                    return newTax
                })
                return newProduct
            })
            setDataDetail(dataMap)
        }
    }

    useEffect(() => {
        getDetailContract()
    }, [])

    return <ContractDetailsContext.Provider value={dataDetail}>
        {children}
    </ContractDetailsContext.Provider>
})
export { ContractDetailsProvider };


