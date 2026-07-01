import { useNavigate } from "react-router-dom";
import { ButtonBase } from "../common";
export function PublicHeader() {
    const navigate = useNavigate();

    return (
        <div className="bg-blue-100 w-full h-[56px] flex px-3 flex-none items-center justify-between ">
            <span>Logo</span>
            <ButtonBase label="Login"
                onClick={(e) => navigate('/login')}
            />
        </div>
    );
}