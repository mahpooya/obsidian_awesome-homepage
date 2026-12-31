import './detailed-note-card-set.scss';
import { TAbstractFile, TFile } from "obsidian";
import * as React from "react";
import { DetailedNoteCard } from "../cards/detailed-note-card/detailed-note-card";

/////////
/////////

interface DetailedNoteCardSetProps {
    files: TAbstractFile[],
}
export const DetailedNoteCardSet = (props: DetailedNoteCardSetProps) => {
    
    const cards = props.files
	    .filter((file): file is TFile => file instanceof TFile)
	    .map( file => {
        return <DetailedNoteCard
            file = {file}
            key = {file.path}
        />
    });

    return <>
        <div
            className = 'ddc_pb_detailed-note-card-set'
        >
            {cards}
        </div>
    </>
}

///////


