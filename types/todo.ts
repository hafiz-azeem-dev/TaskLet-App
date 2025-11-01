import { Timestamp } from 'firebase/firestore';

export interface Todo {
  id: string;
  title: string;
  description: string;
  isDone: boolean;
  createdAt: Timestamp;
}

export interface TodoInput {
  title: string;
  description: string;
}
