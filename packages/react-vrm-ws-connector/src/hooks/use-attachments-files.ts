import { useEffect, useRef, useState } from 'react';
import { omeetHttpClient } from '../services';
import { Conversation } from '../types';

type AttachedFile = {
  fileId: string;
  url: string;
  mimeType: string;
  name: string;
  sizeByte: number;
  createdAt?: string;
  createdBy?: string;
  messageSequence?: number;
};

interface IProps {
  conversation?: Conversation;
}

const useAttachmentsFile = ({ conversation }: IProps) => {
  const page = useRef(1);
  const total = useRef(0);
  const [attachments, setAttachments] = useState<Array<AttachedFile>>([]);
  // const [error, setError] = useState<any>();
  const data = useRef<AttachedFile[]>([]);

  const fetchData = async () => {
    try {
      const res = await omeetHttpClient!.get('attachments', {
        convId: conversation?.conversationId,
        limit: 25,
        offset: 10 * (page.current - 1),
        excludeTypes: 'image,video',
      });
      const duplicatedIndices: Array<number> = [];
      for (let i = 0; i < res.attachments.length; i++) {
        for (let j = 0; j < attachments.length; j++) {
          if (res.attachments[i].fileId === attachments[j].fileId)
            duplicatedIndices.push(i);
        }
      }

      const temp = [...res.attachments];
      for (const i of duplicatedIndices) {
        temp.splice(i, 1);
      }
      data.current = [...attachments, ...temp];
      total.current = res.total;
      setAttachments(data.current);
      // setError(undefined);
    } catch (err) {
      // setError(err);
    }
  };

  const fetchNextPage = () => {
    page.current = page.current + 1;
    fetchData();
  };

  useEffect(() => {
    if (!conversation?.conversationId) {
      data.current = [];
      page.current = 1;
      setAttachments([]);
    } else {
      data.current = [];
      page.current = 1;
      fetchData();
    }
  }, [conversation?.conversationId]);

  return { attachments, fetchNextPage, total: total.current };
};

export default useAttachmentsFile;
