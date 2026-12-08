export interface EditorialLook{slug:string;title:string;collection:string;description:string;pieces:string[]}
// Editorial groupings are keyed to real collections and product slugs in HAJAAR's public catalog.
export const editorialLooks:EditorialLook[]=[
 {slug:'rots-ii-saharan-light',title:'Rhythm of the Sun II · Saharan Light',collection:'ROTS II - Saharan Light',description:'An indigo-led collection celebrating indigenous craft and the meeting of Akwete weaving with tie-dye.',pieces:['asa-obi-set','avo-ii','rana-kaftan']},
 {slug:'rhythm-of-the-sun',title:'Rhythm of the Sun',collection:'Rhythm of the Sun',description:'A collection of expressive forms made to move.',pieces:['uto','ohu-kaftan','ira']},
 {slug:'pulchritude',title:'PULCHRITUDE',collection:'PULCHRITUDE',description:'Explore the current pieces in the PULCHRITUDE collection.',pieces:['farah-dress','dola-dress','inaya-dress']},
 {slug:'ehi',title:'EHI',collection:'EHI',description:'Explore current EHI pieces from the official Hajaar catalog.',pieces:['doreen-silk-set','the-nanya-set','the-ooyi-dress']}
];
