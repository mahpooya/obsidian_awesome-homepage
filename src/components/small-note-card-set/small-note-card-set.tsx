import './small-note-card-set.scss';
import { TAbstractFile, TFile } from "obsidian";
import * as React from "react";
import { SmallNoteCard } from '../cards/small-note-card/small-note-card';

/////////
/////////

interface SmallNoteCardSetProps {
    files: TAbstractFile[],
}
export const SmallNoteCardSet = (props: SmallNoteCardSetProps) => {

    const cards = props.files
	    .filter((file): file is TFile => file instanceof TFile)
	    .map( file => {
        return <SmallNoteCard
            key = {file.path}
            file = {file}
        />
    });

    return <>
        <div
            className = 'ddc_pb_small-note-card-set'
        >
            {cards}
        </div>
    </>
}

///////


