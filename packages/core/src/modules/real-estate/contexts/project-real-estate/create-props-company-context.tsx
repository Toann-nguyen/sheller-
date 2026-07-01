import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { PROJECT_COMPANY_SPONSOR_TYPE, RealEstateAPI } from "../../../../based/servers";
import { PropCompanyModel, ResponseUseCase } from "../../../../models";

export type CreatePropsCompanyContextType = {
    data: PropCompanyModel;
    setData: (value: PropCompanyModel) => void;
    onClear: () => void
    onCreate: (type: PROJECT_COMPANY_SPONSOR_TYPE, data: PropCompanyModel) => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;

}
export const CreatePropsCompanyContext = React.createContext<CreatePropsCompanyContextType>({
    data: new PropCompanyModel(),
    setData: (value: PropCompanyModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onValidate: () => new Promise(() => { })

});
export function useCreatePropsCompanyContext(): CreatePropsCompanyContextType {
    return useContext(CreatePropsCompanyContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreatePropsCompanyProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreatePropsCompanyContext()

    return <CreatePropsCompanyContext.Provider value={zoomUsValue}>{children}</CreatePropsCompanyContext.Provider>
})

const useProviderCreatePropsCompanyContext = (): CreatePropsCompanyContextType => {
    // const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementCompanyContext()
    const [data, setData] = useState<PropCompanyModel>(new PropCompanyModel())

    // Tạo đối tượng ánh xạ
    const createMap: Record<PROJECT_COMPANY_SPONSOR_TYPE, any> = {
        [PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR]: RealEstateAPI.postPropCompanyInvestor,
        [PROJECT_COMPANY_SPONSOR_TYPE.DEVELOPMENT_UNIT]: RealEstateAPI.postPropCompanyDevelopment,
        [PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_UNIT]: RealEstateAPI.postPropCompanyDistribution,
        [PROJECT_COMPANY_SPONSOR_TYPE.FINANCIAL_SPONSOR_UNIT]: RealEstateAPI.postPropCompanySupervision,
        [PROJECT_COMPANY_SPONSOR_TYPE.CONSTRUCTION_CONTRACTOR]: RealEstateAPI.postPropCompanyContractor,
        [PROJECT_COMPANY_SPONSOR_TYPE.SUPERVISION_CONSULTING_UNIT]: RealEstateAPI.postPropCompanySupervision,
        [PROJECT_COMPANY_SPONSOR_TYPE.PLANNING_CONSULTING]: RealEstateAPI.postPropCompanyPlanningConsulting,
        [PROJECT_COMPANY_SPONSOR_TYPE.PROJECT_DESIGN]: RealEstateAPI.postPropCompanyConstructionDesign,
        [PROJECT_COMPANY_SPONSOR_TYPE.LANDSCAPE_DESIGN]: RealEstateAPI.postPropCompanyLandscapeDesign,
        [PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_MANAGEMENT]: RealEstateAPI.postPropCompanyDistributionManagement,
        [PROJECT_COMPANY_SPONSOR_TYPE.BUILDING_MANAGEMENT]: RealEstateAPI.postPropCompanyBuildingManagement,
    };

    // Hàm xử lý logic
    function getAPICreateByType(type: PROJECT_COMPANY_SPONSOR_TYPE) {
        // Kiểm tra xem loại có tồn tại trong ánh xạ không
        const CreateClass = createMap[type];
        if (CreateClass) {
            return CreateClass;
        }

        // Trường hợp không tìm thấy provider cho type
        throw new Error(`Không tìm thấy provider cho type: ${type}`);
    }

    const onClear = () => {
        setData(new PropCompanyModel())
    }

    const onValidate = async () => {
        let isValid = true;
        data.error_name = undefined

        if (data.name == undefined || data.name == null || data.name == "") {
            isValid = false
            data.error_name = "please_enter_business_company_name"
        }
        if (data.tax_code == undefined || data.tax_code == null || data.tax_code == "") {
            isValid = false
            data.error_tax_code = "please_enter_tax_code"
        }
        if (data.short_name == undefined || data.short_name == null || data.short_name == "") {
            isValid = false
            data.error_short_name = "please_enter_short_name"
        }
        return isValid
    }


    const onCreate = async (type: PROJECT_COMPANY_SPONSOR_TYPE, data: PropCompanyModel) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resApi = await getAPICreateByType(type)(data)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res

    }

    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onValidate: onValidate,
    }
}