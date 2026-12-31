import './simple-note-card-set.scss';
import { TAbstractFile, TFile } from "obsidian";
import * as React from "react";
import { SimpleNoteCard } from '../cards/simple-note-card/simple-note-card';

/////////
/////////

interface SimpleNoteCardSetProps {
    files: TAbstractFile[],
}
export const SimpleNoteCardSet = (props: SimpleNoteCardSetProps) => {

    const cards = props.files
	    .filter((file): file is TFile => file instanceof TFile)
	    .map( file => {
        return <SimpleNoteCard
            key = {file.path}
            file = {file}
        />
    });

    return <>
        <div
            className = 'ddc_pb_simple-note-card-set'
        >
            {cards}
        </div>
    </>
}

///////


