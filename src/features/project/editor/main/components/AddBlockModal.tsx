import { PageHeader } from "@components";
import { MdAdd } from "react-icons/md";

function BlockField({ label }: { label: string }){
    return(
        <li className="block-item button button-transparent">
            <p className="block-item-label">
                {label}
            </p>
            <MdAdd className="button-icon block-item-icon" />
        </li>
    )
}

export function AddBlockModal(){
    return(
        <section className="block-section">
            <div className="block-content">
                <ul className="block-list">
                    <BlockField label="Tabs" />
                    <BlockField label="Lyrics" />
                </ul>
            </div>
        </section>
    );
}