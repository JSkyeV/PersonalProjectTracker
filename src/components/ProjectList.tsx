import { useEffect, useState } from "react";
import type { ProjectListItem } from "../types/project";
import ProjectItem from "./ProjectItem";
import ProjectForm from "./ProjectForm";
import mockData from "../../mockData/projectData.json";

export default function ProjectList() {
  const [projectList, setProjectList] = useState<ProjectListItem[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [isError, setIsError] = useState(false);

  // Fetch project list
  // TODO: TURN THIS INTO AN EXTERNAL API TO PREVENT UNNECESSARY RENDERS
  useEffect(() => {
    // Fetch JSON and parse it into ProjectListItems
    const data: ProjectListItem[] = mockData;
    setTimeout(() => {
      if (data) {
        setProjectList(data);
      } else {
        console.error("Data was unavailable.");
        setIsError(true);
      }

      // Turn off fetching flag
      setIsFetching(false);
    }, 5000);
  }, []);

  // Add new project to list
  function addNewProject(project: ProjectListItem) {
    setProjectList([...projectList, project]);
  }

  return (
    <div>
      <button>
        <ProjectForm addNewProject={addNewProject} />
      </button>
      {isFetching ? (
        <div>FETCHING IN PROGRESS</div>
      ) : (
        projectList.map((project) => <ProjectItem key={project.id} />)
      )}
      {isError && <div>AN ERROR OCCURRED</div>}
    </div>
  );
}
