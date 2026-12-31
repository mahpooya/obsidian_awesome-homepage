import './list-note-card-set.scss';
import { TAbstractFile, TFile } from "obsidian";
import * as React from "react";
import { ListNoteCard } from '../cards/list-note-card/list-note-card';

/////////
/////////

interface ListNoteCardSetProps {
    files: TAbstractFile[],
}
export const ListNoteCardSet = (props: ListNoteCardSetProps) => {

    const cards = props.files
	    .filter((file): file is TFile => file instanceof TFile)
	    .map( file => {
        return (
            <ListNoteCard
                key = {file.path}
                file = {file}
            />
        )
    });

    return <>
        <div
            className = 'ddc_pb_list-note-card-set'
        >
            {cards}
        </div>
    </>
}

///////


