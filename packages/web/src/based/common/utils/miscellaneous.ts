export const returnSouceString = (item, sources) => {
    let sourceStr;
    if (item.source) {
        let lst = sources.filter(x => item.source.includes(String(x.code)));
        sourceStr = lst.map(x => x.name).join(', ');
    }
    return sourceStr;
}
