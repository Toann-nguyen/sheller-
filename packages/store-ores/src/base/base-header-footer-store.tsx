
import { HeaderStoreContainer } from "src/modules/store/components/header/header-store";
import { FooterBlackHomeContainer } from "./footer-home/footer-black";

interface IProps {
    children: React.ReactNode
}

export const BaseUseHeaderFooterStore = ({ children }: IProps) => {
    return <div className="w-full h-full p-0 overflow-y-auto flex flex-col items-center bg-gray-50">
        <HeaderStoreContainer />
        <div className=" w-full mt-[96px]">
            {children}
        </div>
        <FooterBlackHomeContainer />
    </div>
}