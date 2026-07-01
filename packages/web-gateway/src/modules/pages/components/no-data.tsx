import { useTranslation } from "react-i18next"

interface INoData {
    label?: string

}


export const NoData = ({ label }: INoData) => {
    const [t,] = useTranslation("login")
    return (
        <div className=" w-full h-[600px] flex flex-col justify-center items-center ">
            <img src="/images/not-found.jpg" />
            <span className=" text-gray-300 text-llg font-medium">{label ? label : t("no_data")}</span>
        </div>
    )
}
