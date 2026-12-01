import type React from "react";
import { MdAdd } from "react-icons/md";

interface AddBlockButtonProps{
    onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export function AddBlockButton({ onClick }: AddBlockButtonProps){
    return(
        <button id="add-block-button" onClick={onClick} type="button" className="button button-primary button-float" title="Add a block">
            <MdAdd className="button-icon" />
        </button>
    );
}