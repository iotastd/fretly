import { useState } from "react";
import { AddBlockButton } from "./components/AddBlockButton";
import { AddBlockModal } from "./components/AddBlockModal";
import { MainContent } from "./components/MainContent";

import type { VisibilityType } from "@types";

export function ProjectEditorMainPage(){
    const [visibility, setVisibility] = useState<VisibilityType>("hidden");

    return(
        <main className="page-editor-main">
            <AddBlockButton onClick={() => { setVisibility(visibility === "visible" ? "hidden" : "visible") }} />
            <AddBlockModal visibility={visibility} />
            <MainContent />
        </main>
    );
}