export enum Priority {
  Low = "Low",
  Medium = "Medium",
  High = "High"
}

export enum Status {
  Pending = "Pending",
  Doing = "Doing",
  Completed = "Completed"
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  creationDate: Date;
}