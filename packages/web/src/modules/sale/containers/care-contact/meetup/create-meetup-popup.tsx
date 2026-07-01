import { observer } from "mobx-react";
import { ContentCreateMeetup } from "../../meetup/create-meetup/content-create-meetup";
import { FooterCreateMeetup } from "../../meetup/create-meetup/footer-create-meetup";
import { HeaderCreateMeetup } from "../../meetup/create-meetup/header-create-meetup";
interface IProps {
    onClose: () => void;
}
export const CreateMeetupPopup = observer(({ onClose }: IProps) => {
    return <div>
        <HeaderCreateMeetup />
        <div className="overflow-y-auto h-[500px]">
            <ContentCreateMeetup />
        </div>
        <FooterCreateMeetup onClose={onClose}/>
    </div>
})