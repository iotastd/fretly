import type { VisibilityType } from "@types";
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

export function AddBlockModal({ visibility = "hidden" }: { visibility: VisibilityType }){
    return(
        <section className={`block-section block-${visibility}`}>
            <div className="block-content">
                <ul className="block-list">
                    <BlockField label="Tabs" />
                    <BlockField label="Lyrics" />
                </ul>
            </div>
        </section>
    );
}