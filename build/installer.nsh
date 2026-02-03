; Custom NSIS script for LingShu
; Register lingshu:// URL scheme

!macro customInstall
  ; Register URL protocol
  WriteRegStr HKCU "Software\Classes\lingshu" "" "URL:LingShu Protocol"
  WriteRegStr HKCU "Software\Classes\lingshu" "URL Protocol" ""
  WriteRegStr HKCU "Software\Classes\lingshu\shell\open\command" "" '"$INSTDIR\LingShu.exe" "%1"'
!macroend

!macro customUnInstall
  ; Remove URL protocol registration
  DeleteRegKey HKCU "Software\Classes\lingshu"
!macroend
