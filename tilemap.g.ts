// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`10001000010909090909090909090909090909050304040404040404040404040404040703040a0a040404040404040a0a04040703040a0a040404040404040a0a04040703040a0a040404040404040a0a04040703040a0a0a0a04040404040a0a04040703040a0a0a0a04040404040a0a040407030404040a0a04040404040404040407030404040a0a04040404040404040407030404040a0a04040404040404040407030404040a0a040404040404040a0407030404040a0a040404040404040a0407030404040a0a040404040404040a0407030404040a0a040404040404040a0407030404040404040404040404040a0407020808080808080808080808080a0806`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . 2 2 . . . . . . . 2 2 . . . 
. . 2 2 . . . . . . . 2 2 . . . 
. . 2 2 . . . . . . . 2 2 . . . 
. . 2 2 2 2 . . . . . 2 2 . . . 
. . 2 2 2 2 . . . . . 2 2 . . . 
. . . . 2 2 . . . . . . . . . . 
. . . . 2 2 . . . . . . . . . . 
. . . . 2 2 . . . . . . . . . . 
. . . . 2 2 . . . . . . . 2 . . 
. . . . 2 2 . . . . . . . 2 . . 
. . . . 2 2 . . . . . . . 2 . . 
. . . . 2 2 . . . . . . . 2 . . 
. . . . . . . . . . . . . 2 . . 
. . . . . . . . . . . . . 2 . . 
`, [myTiles.transparency16,sprites.castle.tilePath1,sprites.castle.tilePath7,sprites.castle.tilePath4,sprites.castle.tilePath5,sprites.castle.tilePath3,sprites.castle.tilePath9,sprites.castle.tilePath6,sprites.castle.tilePath8,sprites.castle.tilePath2,sprites.castle.tileGrass1], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
