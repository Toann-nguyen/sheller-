import { useEffect, useRef, useState } from 'react';
import { ReadyState } from 'react-use-websocket';
import { useVrmWsConnector } from '../index';
import { omeetHttpClient } from '../services';
import { OMEET_EVENT_TYPE } from '../types';
import { Conversation } from '../types/conversation';

const useConversations = () => {
  const {
    isAuthorized,
    readyState,
    lastMessage,
    activeConversation,
    userId
  } = useVrmWsConnector();
  const pageParam = useRef<number>(1);
  const total = useRef<number>(0);
  const conversationRef = useRef<Array<Conversation>>([]);
  const [conversations, setConversations] = useState<Array<Conversation>>([]);

  useEffect(() => {
    if (activeConversation && (activeConversation.conversationName || activeConversation.conversationImage || activeConversation?.participants)) {
      let convers = conversationRef.current.map((conv) => {
        if (conv.conversationId === activeConversation.conversationId) {
          conv.conversationName = activeConversation.conversationName;
          conv.conversationImage = activeConversation.conversationImage;
          conv.participants = activeConversation.participants;
        }
        return conv;
      })
      conversationRef.current = convers;
      setConversations([...conversationRef.current]);
    }
  }, [activeConversation, activeConversation?.conversationName, activeConversation?.conversationImage, activeConversation?.participants]);

  const fetchData = async () => {
    if (!omeetHttpClient) return;
    console.log('fetchData');
    const res: { total: number; results: Array<Conversation> } =
      await omeetHttpClient?.get('conversations', {
        limit: 10,
        offset: (pageParam.current - 1) * 10,
      });
    if (pageParam.current === 1) {
      conversationRef.current = res.results;
    } else
      conversationRef.current = [...conversationRef.current, ...res.results];
    total.current = res.total;
    setConversations(conversationRef.current);
  }

  useEffect(() => {
    if (isAuthorized && readyState === ReadyState.OPEN && conversationRef.current.length === 0) {
      refetch();
    } else {
      pageParam.current = 1;
      conversationRef.current = [];
    }
  }, [isAuthorized, readyState]);

  const fetchNextPage = () => {
    pageParam.current += 1;
    fetchData();
  };

  const refetch = async () => {
    conversationRef.current = [];
    pageParam.current = 1;
    await fetchData();
  }

  useEffect(() => {
    if (lastMessage) {
      if (lastMessage.length === 7 && lastMessage[0] === OMEET_EVENT_TYPE.CMSG && lastMessage[4] === OMEET_EVENT_TYPE.NEW_MESSAGE) {
        let convers = conversationRef.current.map((conv) => {
          if (conv.conversationId === lastMessage[1]) {
            conv.msgPayload = lastMessage[6].payload as any;
            if (activeConversation?.conversationId === conv.conversationId)
              conv.lastSeen = lastMessage[6].sequence;
            conv.msgCreatedAt = lastMessage[6].createdAt;
            conv.msgCreator = lastMessage[6].createdBy;
            conv.currentSequence = lastMessage[6].sequence;
          }
          return conv;
        })

        let index = convers.findIndex(item => item.conversationId === lastMessage[1]);

        if (index > -1) {
          let item = convers.splice(index, 1);
          convers.unshift(item[0]);
        }
        conversationRef.current = convers;
        setConversations([...convers]);
      }
      else if (lastMessage.length === 5 && lastMessage[0] === OMEET_EVENT_TYPE.CMSG && lastMessage[2] === OMEET_EVENT_TYPE.MARK_SEEN) {
        console.log('update mark seen');
        let convers = conversationRef.current.map((conv) => {
          if (activeConversation?.conversationId === conv.conversationId && conv.conversationId === lastMessage[1]) {
            console.log('check', lastMessage[4]);
            // let user = conv.participants.find(item => item.userId === lastMessage[4]);
            // if (user) user.lastSeen = lastMessage[4];
            conv.lastSeen = lastMessage[4];
          }
          return conv;
        })

        setConversations([...convers]);
      }
    }
  }, [lastMessage]);

  const hasNext = (): boolean => {
    if (total.current != conversationRef.current.length) return true;
    return false;
  }

  const deleteConv = (convId) => {
    conversationRef.current = conversationRef.current.filter(item => item.conversationId !== convId);
    setConversations([...conversationRef.current]);
  }

  return {
    conversations,
    // isLoading,
    // isFetchingNextPage,
    hasNextPage: hasNext(),
    fetchNextPage,
    refetch,
    deleteConv,
  };
};

export default useConversations;
