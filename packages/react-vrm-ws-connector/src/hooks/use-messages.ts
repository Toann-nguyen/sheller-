import { useEffect, useRef, useState } from 'react';
import { useVrmWsConnector } from '..';
import { omeetHttpClient } from '../services';
import { Message } from '../types';
import { OMEET_EVENT_TYPE } from '../types/event';
interface TypeMessage {
  messages: Array<Message>;
  fetchMore: () => void;
  totalMessages: number;
}
const useMessages = (): TypeMessage => {
  const { activeConversation, lastMessage } = useVrmWsConnector();
  const fromRef = useRef(0);
  const toRef = useRef(1);
  const [messages, setMessages] = useState<Array<Message>>([]);
  const messageRef = useRef<Array<Message>>([]);
  const [totalMessages, setTotalMessages] = useState(0);


  useEffect(() => {
    if (lastMessage) {
      if (activeConversation?.conversationId !== lastMessage[1])
        return;
      if (lastMessage.length > 6 && lastMessage[0] === OMEET_EVENT_TYPE.CMSG) {
        if (lastMessage[4] === OMEET_EVENT_TYPE.NEW_MESSAGE) {
          fetchDetailMessage(lastMessage[6].id, lastMessage[1]).then((res) => {
            messageRef.current = [...messageRef.current, { ...res, createdBy: lastMessage[6].createdBy }];
            messageRef.current = [...messageRef.current.sort((a, b) => b.sequence - a.sequence)]
            setTotalMessages((prev) => prev + 1);
            setMessages([...messageRef.current]);
          })
        }
      }
      if (lastMessage.length === 5 && lastMessage[2] === OMEET_EVENT_TYPE.DELETE_REACTION) {
        fetchDetailMessage(lastMessage[4], lastMessage[1]).then((res) => {
          messageRef.current = messageRef.current.map((item) => {
            if (item.id === res.id) {
              return {
                ...item,
                reactions: res.reactions
              };
            }
            return item;
          })
          setMessages(messageRef.current);
        }).catch((e) => {
          console.log('error fetchDetailMessage', e);
        })
      }

      if (lastMessage.length >= 4 && lastMessage[2] === OMEET_EVENT_TYPE.REACT) {
        fetchDetailMessage(lastMessage[4], lastMessage[1]).then((res) => {
          messageRef.current = messageRef.current.map((item) => {
            if (item.id === res.id) {
              return {
                ...item,
                reactions: res.reactions
              };
            }
            return item;
          })
          setMessages(messageRef.current);
        }).catch((e) => {
          console.log('error fetchDetailMessage', e);
        })
      }
      if (lastMessage.length === 5 && lastMessage[2] === OMEET_EVENT_TYPE.DELETE_MESSAGE) {
        messageRef.current = messageRef.current.map((item) => {
          if (item.id === lastMessage[4]) {
            return {
              ...item,
              deleted: true
            };
          }
          return item;
        })
        setMessages([...messageRef.current]);
      }
    }
  }, [lastMessage])

  const fetchDetailMessage = async (messageId: string, convId: string) => {
    console.log('fetchDetailMessage', messageId);
    const res: Message = await omeetHttpClient!.get('messages', { messageId: messageId, convId: convId });
    console.log('res DetailMessage', res);
    return res;
  }

  const fetchData = async () => {
    console.log('fetchData');
    const res: Array<Message> = await omeetHttpClient!.get('conv/messages', {
      conversationId: activeConversation?.conversationId,
      from: fromRef.current,
      to: toRef.current,
    });
    if (res) {
      let temp = res.reverse();
      for (let index = 0; index < temp.length; index++) {
        const element = temp[index];
        if (!messageRef.current.find(x => x.id === element.id)) {
          messageRef.current = [...messageRef.current, element];
        }
      }
    }
    setMessages((prev) => ([...messageRef.current]));
  }

  const fetchMore = async () => {
    toRef.current = fromRef.current === 0 ? 1 : fromRef.current;
    fromRef.current = fromRef.current - 20 > 0 ? fromRef.current - 20 : 0;
    await fetchData();
  }

  useEffect(() => {
    if (activeConversation) {
      messageRef.current = [];
      toRef.current = activeConversation.currentSequence > 0 ? activeConversation.currentSequence + 1 : activeConversation.currentSequence + 1;
      fromRef.current = toRef.current - 20 > 0 ? toRef.current - 20 : 0;
      setTotalMessages(activeConversation.currentSequence);
      fetchData();
    } else {
      messageRef.current = [];
      setMessages([]);
    }
  }, [activeConversation]);

  return {
    messages,
    fetchMore,
    totalMessages,
  };
};

export default useMessages;
