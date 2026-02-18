@echo off
set "GAME_DIR=%~dp0"
set "CHROME_TEMP=%TEMP%\ChromeGameProfile"
start chrome --user-data-dir="%CHROME_TEMP%" --allow-file-access-from-files --app="file:///%GAME_DIR%grm_phaser.html"
exit
