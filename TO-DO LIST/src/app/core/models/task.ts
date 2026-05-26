export interface Task {
    id: number;
    title: string;
    description: string;
    createdAt: Date;
    completedAt: Date | null;
    completed: boolean;
}
