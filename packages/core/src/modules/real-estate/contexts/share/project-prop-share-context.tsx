import { observer } from "mobx-react"
import { createContext, useContext, useEffect, useState } from "react"
import { RealEstateAPI } from "../../../../based/servers"
import { ProjectRealEstateModel } from "../../../../models"


interface IProviderProps {
    children: React.ReactNode
    object_id: number
    module: "project" | "property"
}

export type ProjectPropShareCOntextTypes = {
    data: ProjectRealEstateModel
    loading: boolean
}

export const ProjectPropShareCOntext = createContext<ProjectPropShareCOntextTypes>(
    {
        data: new ProjectRealEstateModel(),
        loading: false
    }
)

export const useProjectPropShareContext = () => {
    return useContext(ProjectPropShareCOntext)
}

export const ProjectPropShareCOntextProvider = observer((({ children, module, object_id }: IProviderProps) => {
    const [loading, setLoading] = useState<boolean>(false)
    const [data, setData] = useState<ProjectRealEstateModel>(new ProjectRealEstateModel())

    useEffect(() => {
        initData(object_id)
    }, [object_id])

    const initData = async (id) => {
        try {
            setLoading(true)
            if(module === "project") {
                let res = await getProjectDetail(id)
                setData(res)
            }
            if(module === "property") {
    
            }
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }

    }

    const getProjectDetail = async (id) => {
        let res = await RealEstateAPI.detailProject(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }


    return (
        <ProjectPropShareCOntext.Provider value={
            {
                data,
                loading
            }
        }>
            {children}
        </ProjectPropShareCOntext.Provider>
    )

}))
