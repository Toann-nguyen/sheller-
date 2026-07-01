import { IconBase } from "web-components"

const ItemCompany = () => {
    return (
        <div className="flex flex-col gap-[4px] p-[10px] text-[14px] leading-[16px] font-[400] border-b hover:bg-[#F5F5F5] border-[#EEEEEE] cursor-pointer">
            <div className="font-[500] text-[#141414] ">Công ty cổ phần OWS Việt Nam - 0106721234</div>
            <div className="text-[#757575] flex items-center gap-[4px]">
                <IconBase icon="location-outline" color={"#757575"} size={"16px"} />
                <span className="text-lmd text-left">{"14 Nguyễn Cảnh Dị, Đại Kim, Hoàng Mai, Hà Nội"}</span>
            </div>
            <div className="text-[#757575] flex items-center gap-[4px]">
                <IconBase icon="profile-outline" color={"#757575"} size={"16px"} />
                <span className="text-lmd text-left">{"Đại diện: Nguyễn Doãn Minh Giang "}</span>
            </div>
        </div>
    )
}
export const DropDownListCompanies = () => {
  
    return (
        <>
            <div className="w-[800px] h-[358px] border border-gray-100 py-1.5 z-10 bg-white absolute top-[88px]">
                <ItemCompany />
                <ItemCompany />
                <ItemCompany />
                <ItemCompany />
                <div className="flex flex-row items-center justify-center h-[34px] text-lxs text-[#757575]">
                    Dữ liệu được tổng hợp bởi cục Đăng ký thông tin quốc gia về doanh nghiệp
                </div>
            </div>
        </>
    )
}