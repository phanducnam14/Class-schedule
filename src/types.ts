export type StudyCategory = 'AWS' | 'TOEIC' | 'Coding' | 'Project' | 'Career' | 'Other';

export interface StudyTopic {
  category: StudyCategory;
  title: string;
  items: string[];
}

export interface DaySchedule {
  dayNumber: number; // 1 to 30
  dateStr: string; // "10/06"
  fullDate: string; // "2026-06-10"
  topics: StudyTopic[];
}

export interface TaskProgress {
  [dayNumber: number]: {
    [taskKey: string]: boolean; // key is `category-itemIndex` or item string
  };
}

export interface StudyHours {
  AWS: string;
  TOEIC: string;
  Coding: string;
  Project: string;
  Career: string;
  Other: string;
}
