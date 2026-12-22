<!--

function evaluation(event)
{

  key="unknown";
  if (navigator.appName!="Microsoft Internet Explorer")
  {
    key=event.which;
    if (event.which==8)
      {key="BACK"};
    if (event.which==9)
      {key="TAB"};
    if (event.which==13)
      {key="ENTER"};
    if (event.which==18)
      {key="ALT"};
    if (event.which==19)
      {key="PAUSE"};
    if (event.which==20)
      {key="CAPSLOCK"};
    if (event.which==27)
      {key="ESC"};
    if (event.which==32)
      {key=" "};
    if (event.which==33)
      {key="PGUP"};
    if (event.which==34)
      {key="PGDOWN"};
    if (event.which==35)
      {key="END"};
    if (event.which==36)
      {key="HOME"};
    if (event.which==37)
      {key="CSRLEFT"};
    if (event.which==38)
      {key="CSRUP"};
    if (event.which==39)
      {key="CSRRIGHT"};
    if (event.which==40)
      {key="CSRDOWN"};
    if (event.which==44)
      {key="PRINT"};
    if (event.which==45)
      {key="INS"};
    if (event.which==46)
      {key="DEL"};
    if (event.which==48)
      {key="0"};
    if (event.which==49)
      {key="1"};
    if (event.which==50)
      {key="2"};
    if (event.which==51)
      {key="3"};
    if (event.which==52)
      {key="4"};
    if (event.which==53)
      {key="5"};
    if (event.which==54)
      {key="6"};
    if (event.which==55)
      {key="7"};
    if (event.which==56)
      {key="8"};
    if (event.which==57)
      {key="9"};
    if (event.which==59)
      {key=":"};
    if (event.which==61)
      {key="+"};
    if (event.which==65)
      {key="A"};
    if (event.which==66)
      {key="B"};
    if (event.which==67)
      {key="C"};
    if (event.which==68)
      {key="D"};
    if (event.which==69)
      {key="E"};
    if (event.which==70)
      {key="F"};
    if (event.which==71)
      {key="G"};
    if (event.which==72)
      {key="H";};
    if (event.which==73)
      {key="I";};
    if (event.which==74)
      {key="J";};
    if (event.which==75)
      {key="K";};
    if (event.which==76)
      {key="L";};
    if (event.which==77)
      {key="M"};
    if (event.which==78)
      {key="N"};
    if (event.which==79)
      {key="O"};
    if (event.which==80)
      {key="P"};
    if (event.which==81)
      {key="Q"};
    if (event.which==82)
      {key="R"};
    if (event.which==83)
      {key="S"};
    if (event.which==84)
      {key="T"};
    if (event.which==85)
      {key="U"};
    if (event.which==86)
      {key="V"};
    if (event.which==87)
      {key="W"};
    if (event.which==88)
      {key="X"};
    if (event.which==89)
      {key="Y"};
    if (event.which==90)
      {key="Z"};
    if (event.which==96)
      {key="NUM0"};
    if (event.which==97)
      {key="NUM1"};
    if (event.which==98)
      {key="NUM2"};
    if (event.which==99)
      {key="NUM3"};
    if (event.which==100)
      {key="NUM4"};
    if (event.which==101)
      {key="NUM5"};
    if (event.which==102)
      {key="NUM6"};
    if (event.which==103)
      {key="NUM7"};
    if (event.which==104)
      {key="NUM8"};
    if (event.which==105)
      {key="NUM9"};
    if (event.which==106)
      {key="NUM*"};
    if (event.which==107)
      {key="NUM+"};
    if (event.which==108)
      {key="NUM,"};
    if (event.which==109)
      {key="NUM-"};
    if (event.which==110)
      {key="NUM."};
    if (event.which==111)
      {key="NUM/"};
    if (event.which==112)
      {key="F1"};
    if (event.which==113)
      {key="F2"};
    if (event.which==114)
      {key="F3"};
    if (event.which==115)
      {key="F4"};
    if (event.which==116)
      {key="F5"};
    if (event.which==117)
      {key="F6"};
    if (event.which==118)
      {key="F7"};
    if (event.which==119)
      {key="F8"};
    if (event.which==120)
      {key="F9"};
    if (event.which==121)
      {key="F10"};
    if (event.which==122)
      {key="F11"};
    if (event.which==123)
      {key="F12"};
    if (event.which==188)
      {key="<"};
    if (event.which==190)
      {key=">"};
    if (event.which==191)
      {key="?"};
    if (event.which==192)
      {key="~"};
    if (event.which==219)
      {key="{"};
    if (event.which==220)
      {key="|"};
    if (event.which==221)
      {key="}"};
    if (event.which==222)
      {key="\""};
  }
  else // if Internet Explorer
  {
    key=window.event.keyCode;
    if (window.event.keyCode==8)
      {key="BACK"};
    if (window.event.keyCode==9)
      {key="TAB"};
    if (window.event.keyCode==13)
      {key="ENTER"};
    if (window.event.keyCode==18)
      {key="ALT"};
    if (window.event.keyCode==19)
      {key="PAUSE"};
    if (window.event.keyCode==20)
      {key="CAPSLOCK"};
    if (window.event.keyCode==27)
      {key="ESC"};
    if (window.event.keyCode==32)
      {key=" "};
    if (window.event.keyCode==33)
      {key="PGUP"};
    if (window.event.keyCode==34)
      {key="PGDOWN"};
    if (window.event.keyCode==35)
      {key="END"};
    if (window.event.keyCode==36)
      {key="HOME"};
    if (window.event.keyCode==37)
      {key="CSRLEFT"};
    if (window.event.keyCode==38)
      {key="CSRUP"};
    if (window.event.keyCode==39)
      {key="CSRRIGHT"};
    if (window.event.keyCode==40)
      {key="CSRDOWN"};
    if (window.event.keyCode==44)
      {key="PRINT"};
    if (window.event.keyCode==45)
      {key="INS"};
    if (window.event.keyCode==46)
      {key="DEL"};
    if (window.event.keyCode==48)
      {key="0"};
    if (window.event.keyCode==49)
      {key="1"};
    if (window.event.keyCode==50)
      {key="2"};
    if (window.event.keyCode==51)
      {key="3"};
    if (window.event.keyCode==52)
      {key="4"};
    if (window.event.keyCode==53)
      {key="5"};
    if (window.event.keyCode==54)
      {key="6"};
    if (window.event.keyCode==55)
      {key="7"};
    if (window.event.keyCode==56)
      {key="8"};
    if (window.event.keyCode==57)
      {key="9"};
    if (window.event.keyCode==59)
      {key=":"};
    if (window.event.keyCode==61)
      {key="+"};
    if (window.event.keyCode==65)
      {key="A"};
    if (window.event.keyCode==66)
      {key="B"};
    if (window.event.keyCode==67)
      {key="C"};
    if (window.event.keyCode==68)
      {key="D"};
    if (window.event.keyCode==69)
      {key="E"};
    if (window.event.keyCode==70)
      {key="F"};
    if (window.event.keyCode==71)
      {key="G"};
    if (window.event.keyCode==72)
      {key="H";};
    if (window.event.keyCode==73)
      {key="I";};
    if (window.event.keyCode==74)
      {key="J";};
    if (window.event.keyCode==75)
      {key="K";};
    if (window.event.keyCode==76)
      {key="L";};
    if (window.event.keyCode==77)
      {key="M"};
    if (window.event.keyCode==78)
      {key="N"};
    if (window.event.keyCode==79)
      {key="O"};
    if (window.event.keyCode==80)
      {key="P"};
    if (window.event.keyCode==81)
      {key="Q"};
    if (window.event.keyCode==82)
      {key="R"};
    if (window.event.keyCode==83)
      {key="S"};
    if (window.event.keyCode==84)
      {key="T"};
    if (window.event.keyCode==85)
      {key="U"};
    if (window.event.keyCode==86)
      {key="V"};
    if (window.event.keyCode==87)
      {key="W"};
    if (window.event.keyCode==88)
      {key="X"};
    if (window.event.keyCode==89)
      {key="Y"};
    if (window.event.keyCode==90)
      {key="Z"};
    if (window.event.keyCode==96)
      {key="NUM0"};
    if (window.event.keyCode==97)
      {key="NUM1"};
    if (window.event.keyCode==98)
      {key="NUM2"};
    if (window.event.keyCode==99)
      {key="NUM3"};
    if (window.event.keyCode==100)
      {key="NUM4"};
    if (window.event.keyCode==101)
      {key="NUM5"};
    if (window.event.keyCode==102)
      {key="NUM6"};
    if (window.event.keyCode==103)
      {key="NUM7"};
    if (window.event.keyCode==104)
      {key="NUM8"};
    if (window.event.keyCode==105)
      {key="NUM9"};
    if (window.event.keyCode==106)
      {key="NUM*"};
    if (window.event.keyCode==107)
      {key="NUM+"};
    if (window.event.keyCode==108)
      {key="NUM,"};
    if (window.event.keyCode==109)
      {key="NUM-"};
    if (window.event.keyCode==110)
      {key="NUM."};
    if (window.event.keyCode==111)
      {key="NUM/"};
    if (window.event.keyCode==112)
      {key="F1"};
    if (window.event.keyCode==113)
      {key="F2"};
    if (window.event.keyCode==114)
      {key="F3"};
    if (window.event.keyCode==115)
      {key="F4"};
    if (window.event.keyCode==116)
      {key="F5"};
    if (window.event.keyCode==117)
      {key="F6"};
    if (window.event.keyCode==118)
      {key="F7"};
    if (window.event.keyCode==119)
      {key="F8"};
    if (window.event.keyCode==120)
      {key="F9"};
    if (window.event.keyCode==121)
      {key="F10"};
    if (window.event.keyCode==122)
      {key="F11"};
    if (window.event.keyCode==123)
      {key="F12"};
    if (window.event.keyCode==188)
      {key="<"};
    if (window.event.keyCode==190)
      {key=">"};
    if (window.event.keyCode==191)
      {key="?"};
    if (window.event.keyCode==192)
      {key="~"};
    if (window.event.keyCode==219)
      {key="{"};
    if (window.event.keyCode==220)
      {key="|"};
    if (window.event.keyCode==221)
      {key="}"};
    if (window.event.keyCode==222)
      {key="\""};
  }
  keyListener(key);
}


document.onkeyup = evaluation;


