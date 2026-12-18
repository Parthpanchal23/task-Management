import { useState } from "react";
import NewProject from "./components/NewProject";
import NoprojectSelected from "./components/NoprojectSelected";
import ProjectSidebar from "./components/ProjectSidebar";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectID: undefined,
    projects: [],
    tasks: [],
  });
  function handleAddTask(text) {
    setProjectState((prevstate) => {
      const taskId = Math.random();
      const newTask = {
        text:text,
        projectId:prevstate.selectedProjectID,
        id: taskId,
      };
      return {
        ...prevstate,
        tasks: [...prevstate.tasks, newTask],
      };
    });
  }
  function handleDeleteTask(id) {
     setProjectState((prevstate) => {
      return {
        ...prevstate,
        tasks: prevstate.tasks.filter(
          (task) => task.id !== id,
        ),
      };
    });
  }

  function handleSelectProject(id) {
    setProjectState((prevstate) => {
      return {
        ...prevstate,
        selectedProjectID: id,
      };
    });
  }
  function handleStartAddProject() {
    setProjectState((prevstate) => {
      return {
        ...prevstate,
        selectedProjectID: null,
      };
    });
  }

  function handleAddProject(projectData) {
    const projectId = Math.random();
    setProjectState((prevstate) => {
      const newProject = {
        ...projectData,
        id: projectId,
      };
      return {
        ...prevstate,
        selectedProjectID: undefined,
        projects: [...prevstate.projects, newProject],
      };
    });
  }
  function handleCancelAddProject() {
    setProjectState((prevstate) => {
      return {
        ...prevstate,
        selectedProjectID: undefined,
      };
    });
  }

  function handleDeleteProject() {
    setProjectState((prevstate) => {
      return {
        ...prevstate,
        selectedProjectID: null,
        projects: prevstate.projects.filter(
          (project) => project.id !== prevstate.selectedProjectID,
        ),
      };
    });
  }

  const selectedProject = projectState.projects.find(
    (project) => project.id === projectState.selectedProjectID,
  );
  let content = (
    <SelectedProject
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
      project={selectedProject}
      onDelete={handleDeleteProject}
      tasks={projectState.tasks}
    />
  );
  if (projectState.selectedProjectID === null) {
    content = (
      <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject} />
    );
  } else if (projectState.selectedProjectID === undefined) {
    content = <NoprojectSelected onStartAddProject={handleStartAddProject} />;
  }
  return (
    <main className="h-screen my-8 flex">
      <ProjectSidebar
        project={projectState.projects}
        onStartAddProject={handleStartAddProject}
        onSelectProject={handleSelectProject}
      />
      {/* <NewProject /> */}
      {content}
    </main>
  );
}

export default App;
