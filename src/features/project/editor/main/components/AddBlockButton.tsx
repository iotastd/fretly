import { MdAdd } from "react-icons/md";

export function AddBlockButton(){
    return(
        <button type="button" className="button button-primary button-float" title="Add a block">
            <MdAdd className="button-icon" />
        </button>
    );
}