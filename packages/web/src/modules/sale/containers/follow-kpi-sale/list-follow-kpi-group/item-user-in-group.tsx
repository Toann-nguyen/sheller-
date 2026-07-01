import { useFollowKPISaleContext } from "core-modules";
import { observer } from "mobx-react";

export const ItemUserInGroup = observer(() => {
    const { data } = useFollowKPISaleContext();
    return <div className="flex flex-row w-full">
        <div className="sticky left-0 bg-white flex-none w-[323px] border-x border-b flex flex-row items-center">
            <div className="w-full h-full px-3 flex flex-row items-center">
                <span className="text-lmd text-center font-medium">{"Nguyễn Văn A"}</span>
            </div>
        </div>
        <div className="flex flex-row items-center">
            {data.criterias.map((criteria, i) =>
                <div className="flex flex-row">
                    {[1, 2, 3].map((item, k) =>
                        <ItemResultInUser key={k} />

                    )}
                </div>

            )}
        </div>
    </div>
});


const ItemResultInUser = observer(() => {
    return <div className="w-[125px] h-[50px] flex-none flex justify-center items-center border-r border-b">
        <span>{1}</span>
    </div>
})