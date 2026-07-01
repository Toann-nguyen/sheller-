import { createContext, useContext, useEffect, useState } from "react";
import { AgencyDistributionInformationCompany, AgencyDistributionListModel, ProductForAgencyModel } from "../../../models";
import { observer } from "mobx-react-lite";
import { useManagementAgencyDistributionContext } from "./management-agency-distribution-context";
import moment from "moment";

interface IProp {
    children?: React.ReactNode;
}

export type CreateAgencyDistributionContextType = {
    data: AgencyDistributionListModel;
    convertAgency: (item: AgencyDistributionInformationCompany) => void;
    clearData: () => void;
    isChooseAgency: boolean;
    isModalOpen: boolean;
    setIsChooseAgency: (value: boolean) => void;
    setIsModalOpen: (value: boolean) => void;
    onValidate: () => boolean;
    paginatedProducts: ProductForAgencyModel[];  // Changed to array type
    totalPages: number;
    totalProducts: number;
    currentPage: number;
    pageSize: number;
    setCurrentPage: (value: number) => void;
}

export const CreateAgencyDistributionContext = createContext<CreateAgencyDistributionContextType>({
    data: new AgencyDistributionListModel(),
    convertAgency: () => { },
    clearData: () => { },
    isChooseAgency: false,
    isModalOpen: false,
    setIsModalOpen: (value: boolean) => { throw "" },
    setIsChooseAgency: (value: boolean) => { throw "" },
    onValidate: () => { return false },
    paginatedProducts: [],  // Ensure an empty array default
    totalPages: 0,
    totalProducts: 0,
    currentPage: 1,
    pageSize: 25,
    setCurrentPage: (value: number) => { throw "" },
});


export const CreateAgencyDistributionContextProvider = observer(({ children }: IProp) => {
    const { itemUpdate, setItemUpdate, setStep, onRefresh, setCreateOrUpdate, isCreateOrUpdate } = useManagementAgencyDistributionContext()

    const [data, setData] = useState<AgencyDistributionListModel>(new AgencyDistributionListModel());
    const [isChooseAgency, setIsChooseAgency] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 25;


    const initDataUpdate = () => {
        const newData = new AgencyDistributionListModel();
        if (itemUpdate) {
            Object.assign(data, { ...newData, ...itemUpdate })
        } else {
            Object.assign(data, { ...newData, created_at: moment().format("DD/MM/YYYY") })
        }
    }

    useEffect(() => {
        initDataUpdate()
    }, [itemUpdate])

    const clearData = () => {
        setItemUpdate(new AgencyDistributionListModel());
        setData(new AgencyDistributionListModel());
    }

    const onValidate = () => {
        let isValid = true;

        if (!data.agency.tax_code) {
            data.err_agency_id = 'MST/ORES ID is incorrect, please check again!';
            isValid = false;
        }
        return isValid;
    }

    const convertAgency = (item: AgencyDistributionInformationCompany) => {
        data.agency.name = item.name;
        data.agency.tax_code = item.tax_code;
        data.agency.ores_id = item.ores_id;
        data.agency.address = item.address;
        data.agency.phone_number = item.phone_number;
        data.agency.email = item.email;
        data.agency.representative = item.representative;
    }

    // PAGINATION
    const totalProducts = data.products?.length || 0;
    const totalPages = Math.ceil(totalProducts / pageSize);
    const paginatedProducts = data.products ? data.products.slice((currentPage - 1) * pageSize, currentPage * pageSize) : [];

    return (
        <CreateAgencyDistributionContext.Provider value={{
            data,
            isChooseAgency,
            setIsChooseAgency,
            isModalOpen,
            setIsModalOpen,
            convertAgency,
            onValidate,
            clearData,
            paginatedProducts,
            totalPages,
            totalProducts,
            currentPage,
            setCurrentPage,
            pageSize
        }}>
            {children}
        </CreateAgencyDistributionContext.Provider>
    )
});

export const useCreateAgencyDistributionContext = () => {
    return useContext(CreateAgencyDistributionContext);
}
