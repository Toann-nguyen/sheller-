import { BaseUseHeaderAndFooterHome } from "./base-header-footer-home";
import { BaseSuportContainer } from "./base-suport";
import { TabProdContainer } from "./base-tab-prod";
import { TabSolutionContainer } from "./base-tab-solution";

interface IProps {
    route: string
    title: string
    app: string;
    solution?: boolean
}

export const SuportScreenContainer = ({ route, title, app, solution }: IProps) => {

    return <>
        <BaseUseHeaderAndFooterHome children={<>
            {solution ? <TabSolutionContainer route={route} title={title} /> : <TabProdContainer route={route} title={title} />}
            {solution ? <BaseSuportContainer solution={true} app={app} /> : <BaseSuportContainer app={app} />}
        </>} />
    </>

}