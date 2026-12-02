import { createContext } from "react";
import { Outlet } from "react-router";

// ProjectEditorKernal
export const ProjectEditorContext = createContext([
    {
        
    }
]);

export function EditorProvider() {
    return(
        <>
        <Outlet />
        </>
    );
}