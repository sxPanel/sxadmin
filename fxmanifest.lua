fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Snipz'
description 'Qbox admin menu with ACE permissions and NUI controls'
version '2.0.0'

ui_page 'web/index.html'

shared_scripts {
    '@ox_lib/init.lua',
    '@snipz_lib/shared/init.lua',
    'config.lua'
}

client_scripts {
    'client/main.lua'
}

server_scripts {
    'server/main.lua'
}

files {
    'client/catalog.lua',
    'client/field_camera.lua',
    'web/index.html',
    'web/style.css',
    'web/players.css',
    'web/field.css',
    'web/app.js',
    'web/players.js',
    'web/field.js',
    'web/assets/fonts/*.woff2',
    'web/assets/fonts/*.txt',
    'web/housing.js',
    'web/map.jpg',
    'web/map.png',
    'web/assets/map.jpg',
    'web/assets/map.png',
    'web/assets/notification.mp3'
}

dependencies {
    'ox_lib',
    'qbx_core',
    'snipz_lib'
}
