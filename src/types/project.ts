import type TaskListItem from "./task";

export interface ProjectListItem {
  id: string;
  name: string;
  // May be undefined until the project is given a task
  tasks?: TaskListItem[];
}
