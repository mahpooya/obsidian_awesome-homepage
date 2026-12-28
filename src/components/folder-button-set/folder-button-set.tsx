import './folder-button-set.scss';
import { TAbstractFile, TFolder } from "obsidian";
import * as React from "react";
import { FolderButton } from "../folder-button/folder-button";

/////////
/////////

interface FolderButtonSetProps {
    folders: TAbstractFile[],
}
export const FolderButtonSet = (props: FolderButtonSetProps) => {

    const cards = props.folders.map( folder => {
        return <FolderButton
            folder = {folder as TFolder}
            key = {folder.path}
        />
    });

    return <>
        <div
            className = 'awesome-homepage_folder-set'
        >
            {cards}
        </div>
    </>
}
