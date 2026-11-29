import { AddBlockButton } from "./components/AddBlockButton";
import { AddBlockModal } from "./components/AddBlockModal";

export function ProjectEditorMainPage() {
    return(
        <main className="page-editor-main">
            <AddBlockButton />
            <AddBlockModal />
        </main>
    );
}