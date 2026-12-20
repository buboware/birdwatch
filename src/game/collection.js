// Packaged field notes are immutable. They are compressed numerical
// exposures in the same format as the player's camera, never image data.
import notes from '../bake/ready/featured.json';
export const collection=Object.freeze(notes.map(shot=>shot.id));
export async function featured(id){
    const note=notes.find(s=>s.id===id);
    if(!note)return null;
    const raw=atob(note.body),bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return {...note,body:bytes.buffer,featured:true,
            edition:String(notes.indexOf(note)+1).padStart(2,'0')}
}
