import { observer } from "mobx-react";
import { ContentCreateMeetup } from "./content-create-meetup";
import { FooterCreateMeetup } from "./footer-create-meetup";
import { HeaderCreateMeetup } from "./header-create-meetup";

export const CreateMeetupContainer = observer(() => {
    return <div>
        <HeaderCreateMeetup />
        <ContentCreateMeetup />
        <FooterCreateMeetup />
    </div>
})