import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import { AuthorizeMsg } from './models';
import UpstreamMessage from './models/common';
import { omeetHttpClient } from './services';
import { OMEET_EVENT_TYPE } from './types';
import { Conversation } from './types/conversation';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

interface IVrmWsConnectorProvider {
  userId?: string;
  setWsAccessToken: (token: string) => void;
  readyState: ReadyState;
  activeConversation?: Conversation;
  setActiveConversation: (conv?: Conversation) => void;
  lastMessage?: Array<any>;
  isAuthorized: boolean;
  send: (msg: UpstreamMessage) => void;
}

const VrmWsConnectorContext = createContext<
  IVrmWsConnectorProvider | undefined
>(undefined);

export const VrmWsConnectorProvider = ({
  children,
  socketUrl,
  workplaceId,
}: {
  children: ReactNode;
  socketUrl: string;
  workplaceId: string;
}) => {
  useEffect(() => {
    // console.log('[LIB] initialize 1: ');
  }, []);

  useEffect(() => {
    // console.log('[LIB] initialize 2: ', socketUrl, workplaceId);
  }, [socketUrl, workplaceId]);
  const isAuthorized = useRef(false);
  const userId = useRef<string>();
  // const [isAuthorized, setIsAuthorized] = useState(false);
  const [apiAccessToken, setApiAccessToken] = useState<string>();
  const [wsAccessToken, setWsAccessToken] = useState<string>();

  const [lastWsMessage, setLastWsMessage] = useState<Array<any>>();

  const [activeConversation, setActiveConversation] = useState<Conversation>();

  // const queueRef = useRef<Array<Array<any>>>([]);
  // const [queueLength, setQueueLength] = useState(0);

  const {
    readyState,
    sendMessage,
    lastMessage: rawLastMessage,
  } = useWebSocket(socketUrl, {
    shouldReconnect: () => true,
    reconnectInterval: 1000,
  });

  useEffect(() => {
    // console.log('[LIB] readyState = ', readyState);
  }, [readyState]);

  const initSocket = (apiAccessToken: string) => {
    if (apiAccessToken)
      omeetHttpClient.init({
        apiUrl: 'https://dev.8xff.net/api/vrm-chat/v1',
        accessToken: apiAccessToken,
        workplaceId,
      });
  };


  useEffect(() => {
    let pingInterval = setInterval(() => {
      send({ content: ["ping"], log: () => { } })
    }, 10000)
    return () => {
      clearInterval(pingInterval)
    }
  }, [sendMessage]);

  useMemo(async () => {
    if (rawLastMessage) {
      try {
        // console.log('rawLastMessage', rawLastMessage.data.text())
        const dataStr = await rawLastMessage.data.text();
        const data: Array<any> = JSON.parse(dataStr);
        // console.log('data', data)
        if (data.length > 0) {
          listenerEvent(data)
        }
      } catch (err) {
        setLastWsMessage(undefined);
      }
    } else {
      setLastWsMessage(undefined);
    }

  }, [rawLastMessage]);

  // useEffect(() => {
  //   console.log('run111111', queueLength)
  //   setTimeout(() => {
  //     if (queueLength > 0) {
  //       const last = queueRef.current.pop();
  //       setLastWsMessage(last);
  //       setQueueLength(queueRef.current.length);
  //     }
  //   }, 200);
  // }, [queueLength]);

  const send = useCallback(
    (msg: UpstreamMessage) => {
      sendMessage(JSON.stringify(msg.content));
    },
    [sendMessage]
  );

  useEffect(() => {
    // console.log('[LIB] wsAccessToken = ', wsAccessToken);
    if (wsAccessToken) {
      send(new AuthorizeMsg({ token: wsAccessToken }));
    }
  }, [wsAccessToken]);

  // useEffect(() => {
  //   console.log('[LIB] isAuthorized = ', isAuthorized);
  // }, [isAuthorized]);

  const listenerEvent = (data) => {
    switch (data[0]) {
      case OMEET_EVENT_TYPE.AUTH:
        if (data[1] === 'success') {
          isAuthorized.current = true;
          userId.current = data[2];
          initSocket(data[3]);
        } else {
          isAuthorized.current = false;
        }
        break;
      default:
        setLastWsMessage(data);
        break;
    }
  };

  return (
    <VrmWsConnectorContext.Provider
      value={{
        userId: userId.current,
        setWsAccessToken,
        readyState,
        activeConversation,
        setActiveConversation,
        isAuthorized: isAuthorized.current,
        lastMessage: lastWsMessage,
        send,
      }}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </VrmWsConnectorContext.Provider>
  );
};

export const useVrmWsConnector = () => {
  return useContext(VrmWsConnectorContext)!;
};
