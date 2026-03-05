info.onCountdownEnd(function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(-1)
})
let projectile2: Sprite = null
let projectile: Sprite = null
scene.setBackgroundImage(assets.image`Freeway`)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . 
    . . . f f f f f f . . . . 
    . f f f e e e f f f . . . 
    . f f e e e e e f f f . . 
    f f e e e e e e e f f f . 
    f e e e e e e e e e e f f 
    f e e e e e e e e f f f f 
    f e e e 6 6 6 e d f f f . 
    f f 6 6 6 7 6 6 6 f f f . 
    f f d d 6 1 6 d d f f . . 
    . f f f d 6 d d d f . . . 
    . 5 5 5 7 d d 7 f f . . . 
    . e 5 5 7 7 7 7 7 f . . . 
    . f e e f e e e e f f . . 
    . f e f f f f f e f f . . 
    . . f f . . . f f f . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 0, 100)
mySprite.setStayInScreen(true)
scroller.scrollBackgroundWithSpeed(-50, 0)
info.startCountdown(15)
animation.runImageAnimation(
mySprite,
[img`
    . . . . . . . . . . . . . 
    . . . f f f f f f . . . . 
    . f f f e e e e f f . . . 
    . f f e e e e e f f f . . 
    f f e e e e e e e f f f . 
    f e e e e e e f f e e e f 
    f e e f f f f d f f e e f 
    f f f f f 6 f d d f e f . 
    f f 6 6 6 7 6 6 d f f f . 
    f f d d 6 1 6 d d f f . . 
    . f f f d 6 d d d f . . . 
    . d d d 7 7 7 7 f f . . . 
    . e d d 7 7 7 7 7 f . . . 
    . f e e f e e e e f f . . 
    . f f f f f f f e f f . . 
    . . f f . . . f f f . . . 
    `,img`
    . . . . . . . . . . . . . 
    . . . f f f f f f . . . . 
    . f f f f e e e f f . . . 
    . f f f f f f e f f f . . 
    f f f e e f f f e f f f . 
    f e f f e e f f f e e f f 
    f e e f f f f d f f e f f 
    f e f f f 6 f d d f f f . 
    f f 6 6 6 7 6 6 d f f . . 
    . f d d 6 1 6 d d f f . . 
    . f d d d 6 d d d f . . . 
    . . f 7 7 7 7 7 f f . . . 
    . . f 7 7 7 7 7 7 f . . . 
    . f f e e e e e e e f . . 
    . f f e f f f f e e f . . 
    . . f f . . . f e f . . . 
    `,img`
    . . . f f f f f . . . . . 
    . f f f e e e e f f . . . 
    . f e f f e e e e e f . . 
    f f e e e f f e e e f . . 
    f e f f e e f f e e e f f 
    e e e f f f f d f e e e f 
    e f f f f 6 f d d e e f . 
    f f 6 6 6 7 6 6 d f f . . 
    . f d d 6 1 6 d d f . . . 
    . f f f d 6 d d d f . . . 
    . . f 7 7 7 7 7 f f . . . 
    . . f d d 7 7 7 7 f . . . 
    . . f 7 7 7 7 7 7 f . . . 
    . . f e e f e e e f . . . 
    . . . f e e e f f . . . . 
    . . . . f f f . . . . . . 
    `],
150,
true
)
forever(function () {
    projectile = sprites.createProjectileFromSide(img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f f . . . . 
        . c d d d d d d e e d d f . . . 
        . c d 7 d d 7 d e e b d c . . . 
        c d d f d d f d e e b d c . f f 
        c d e e d d d d e e f c . f e f 
        c d d d d c d e e e f . . f e f 
        . f c c c d e e e f f . . f e f 
        . . f f f f f 7 7 7 e f . f e f 
        . . . . f e e e 7 e e e f f f . 
        . . f f e f e 7 7 7 e e e f . . 
        . f e f f e e f f f e e e f . . 
        f d d b 7 d c f f f f f f b f . 
        f d d c d d d f . . f c d d f . 
        . f f f f f f f . . . f f f . . 
        `, -90, 0)
    projectile.y = randint(15, 115)
    pause(1000)
    animation.runImageAnimation(
    projectile,
    [img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . f f 
        c c c c c d d d e e f c . f e f 
        . f d d d d d e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f e f 
        . . . f e f f e f e e e e f f . 
        . . . f e f f e f e e e e f . . 
        . . . f d b f d b f f e f . . . 
        . . . f d d c d d b b d f . . . 
        . . . . f f f f f f f f f . . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        c d e e d d d d e e d d f . . . 
        c d d d d c d d e e b d c . . . 
        c c c c c d d e e e b d c . f f 
        . f d d d d e e e f f c . f e f 
        . f f f f f f e e e e f . f e f 
        . f f f f e e e e e e e f f e f 
        f d d f d d f e f e e e e f f . 
        f d b f d b f e f e e e e f . . 
        f f f f f f f f f f f f e f . . 
        . . . . . . . . . f c d d f . . 
        . . . . . . . . . . f f f f . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f f . . . . 
        . c d d d d d d e e d d f . . . 
        . c d f d d f d e e b d c . . . 
        c d d f d d f d e e b d c . f f 
        c d e e d d d d e e f c . f e f 
        c d d d d c d e e e f . . f e f 
        . f c c c d e e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f f . 
        . . f f e f e e f e e e e f . . 
        . f e f f e e f f f e e e f . . 
        f d d b d d c f f f f f f b f . 
        f d d c d d d f . . f c d d f . 
        . f f f f f f f . . . f f f . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f f f . . . . 
        . . f d d d e e e e d d f . . . 
        . c d d d d d e e e b d c . . . 
        . c d d d d d d e e b d c . . . 
        c d d f d d f d e e f c . f f . 
        c d d f d d f d e e f . . f e f 
        c d e e d d d d e e f . . f e f 
        . f d d d c d e e f f . . f e f 
        . . f f f d e e e e e f . f e f 
        . . . . f e e e e e e e f f f . 
        . . . . f f e e e e e b f f . . 
        . . . f e f f e e c d d f f . . 
        . . f d d b d d c f f f . . . . 
        . . f d d c d d d f f . . . . . 
        . . . f f f f f f f . . . . . . 
        `,img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . . . 
        c c c c c d d e e e f c . . . . 
        . f d d d d e e e f f . . . . . 
        . . f f f f f e e e e f . . . . 
        . . . . f f e e e e e e f . f f 
        . . . f e e f e e f e e f . e f 
        . . f e e f e e f e e e f . e f 
        . f b d f d b f b b f e f f e f 
        . f d d f d d f d d b e f f f f 
        . . f f f f f f f f f f f f f . 
        `],
    100,
    true
    )
})
forever(function () {
    projectile2 = sprites.createProjectileFromSide(assets.image`Tourist`, -90, 0)
    projectile2.y = randint(15, 115)
    projectile2.setKind(SpriteKind.Enemy)
    pause(2100)
    animation.runImageAnimation(
    projectile2,
    assets.animation`Animated Tourist`,
    100,
    true
    )
})
