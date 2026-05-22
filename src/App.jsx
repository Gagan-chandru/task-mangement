import { useState } from 'react';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import './App.css';
import Login from './Pages/Login';
import Users from './Components/Users/Users';
import CreateUser from './Components/Users/CreateUser';
import EditUser from './Components/Users/EditUser';
import Project from './Components/Projects/Project';
import CreateProject from './Components/Projects/CreateProject';
import EditProject from './Components/Projects/EditProject';
import Welcome from './Pages/Welcome';
import Task from './Components/Tasks/Task';
import Layout from './Pages/Layout';


function App() {

  return (
   <BrowserRouter>
   <Routes>
   <Route path="/" element = {<Login/>}/>
   <Route element = {<Layout/>}>
   <Route path="/users" element = {<Users/>}/>
   <Route path="/users/edit/:id" element = {<EditUser/>}/>
   <Route path="/users/create" element = {<CreateUser/>}/>
   <Route path="/projects" element = {<Project/>}/>
   <Route path="/projects/create" element = {<CreateProject/>}/>
   <Route path="/projects/edit/:id" element = {<EditProject/>}/>
   <Route path="/welcome" element = {<Welcome/>}/>
   <Route path="/tasks" element = {<Task/>}/>
   </Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App
