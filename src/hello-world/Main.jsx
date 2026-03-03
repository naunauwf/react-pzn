import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld";
import { StrictMode } from "react";
import Container from "./Container";
import ToDoList from "../todolist/ToDoList";
import Table from "../table/Table";
import AlertButton from "../button/AlertButton";
import MyButton from "../button/MyButton";
import ToolBar from "../button/Toolbar";
import SearchForm from "../form/SearchForm";
import SayHelloForm from "../form/SayHelloForm";
import Counter from "../form/Counter";

createRoot(document.getElementById('root'))
.render(
    <StrictMode>
        <Container>
            <HelloWorld />
            <ToDoList />
            <Table />

            <AlertButton text='click me' message='you click me' />

            <MyButton text='smash me' onSmash={() => alert('you smash me')} />

            <ToolBar onClick={(e) => {
                e.stopPropagation();
                alert('you click toolbar')
            }}/>

            <SearchForm />

            <SayHelloForm />

            <Counter />
            <Counter />
        </Container>
    </StrictMode>  
)