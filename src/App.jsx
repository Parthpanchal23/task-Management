import { useState } from "react";
import NewProject from "./components/NewProject";
import NoprojectSelected from "./components/NoprojectSelected";
import ProjectSidebar from "./components/ProjectSidebar";

function App() {
  const [projectState,setProjectState]= useState({
    
    selectedProjectID:undefined,
    projects:[]
  });

  function handleStartAddProject() {
    setProjectState(prevstate=>{
      return{
      ...prevstate,
      selectedProjectID:null,
    }
  });
  }

  function handleAddProject(projectData){
    setProjectState(prevstate=>{
      const newProject={
        ...projectData,
        id:Math.random()
      }
      return {...prevstate,
        projects:[...prevstate.projects,newProject]
      }
    })
  }

  let content;
  if(projectState.selectedProjectID === null) {
    content=<NewProject onAdd={handleAddProject}/>
  } else if(projectState.selectedProjectID === undefined){
    content=<NoprojectSelected onStartAddProject={handleStartAddProject}/>
  }
  return (
    <main className="h-screen my-8 flex">
      <ProjectSidebar onStartAddProject={handleStartAddProject}/>
      {/* <NewProject /> */}
      {content}
    </main>
  );
}

export default App;
