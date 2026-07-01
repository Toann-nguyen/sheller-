import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { dataSubMenu } from 'web-common';
import { ManageMessagTemplateScreen } from '../advance/screens/message_template';
import { ChatPrivateScreen } from './screens/chat-private';
import { ChatScreen } from './screens/chat-screen';
import { FriendQueueScreen } from './screens/friend-queue';
import { ManagementFriendScreen } from './screens/management-friend';
import { ManagerTagScreen } from './screens/manager-tag';
import { MessageTemplateOAScreen } from './screens/message-tempalte-oa';
import { PostScreen } from './screens/post-comment-screen';
import { ProfileOAScreen } from './screens/profile-oa';
import { SettingChatScreen } from './screens/setting-chat';
interface IProps {
    // path: string;
}

export const ChatRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    const { sessionStore } = useCoreStores();

    useEffect(() => {
        let arr = location.pathname.split('/');
        if (arr.length === 2) {
            let dataMenuWarehouse = dataSubMenu.filter(x => x.parent === arr[1]);
            let dataMenuPermission = sessionStore.role_info?.menus;
            if (dataMenuPermission && dataMenuPermission?.length > 0) {
                if (dataMenuPermission.find(x => x === "chat_all")) {
                    navigator('/chat/chat_all')
                } else {
                    let menuNavigate = "";
                    for (let index = 0; index < dataMenuWarehouse.length; index++) {
                        const element = dataMenuWarehouse[index];
                        if (dataMenuPermission?.find(x => x === element.route)) {
                            menuNavigate = element.route;
                            break;
                        }
                    }
                    navigator(`/chat/${menuNavigate}`)
                }
            }
        }
    }, [location])
    return (
        <Routes>
            <Route path='/chat_all' element={<ChatScreen />}></Route>
            <Route path='/posts' element={<PostScreen />}></Route>
            <Route path='/chat_private' element={<ChatPrivateScreen />}></Route>

            {/* <Route path='/facebook' element={<ChatFacebookScreen />}></Route>
            <Route path='/facebook_page' element={<ChatFacebookPageScreen />}></Route>
            <Route path='/zalo' element={<ChatZaloScreen />}></Route>
            <Route path='/zalo_oa' element={<ChatZaloOAScreen />}></Route> */}
            <Route path='/manager_tag' element={<ManagerTagScreen />}></Route>
            <Route path='/setting' element={<SettingChatScreen />}></Route>
            <Route path='/profile_oa' element={<ProfileOAScreen />}></Route>
            <Route path='/message_template_oa' element={<MessageTemplateOAScreen />}></Route>
            <Route path='/friend_queue' element={<FriendQueueScreen />}></Route>
            <Route path='/management_friend' element={<ManagementFriendScreen />}></Route>
            <Route path='message_template' element={<ManageMessagTemplateScreen />} />

            {/* <Route path="*" element={<ErrorPage404 />} /> */}
        </Routes>
    );
})