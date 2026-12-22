<%@page contentType="text/html" pageEncoding="UTF-8"%>
<link rel="stylesheet" href="../csslib/common.css">
<script src="../jslib/localeAlert.js"></script>
<script src="../jslib/keyListener.js"></script>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Alert</title>
	</head>
      <body class="form_bgcolor" onLoad="doOnLoad()">
	<form name="localeAlert" id="localeAlert">
	  <table align="center" >
        <br>
  	<tr align="center">
 	   <td>
                <label id='alertText' >alert</label>
 	   </td>
 	</tr>
 	<tr align="center">
 	  <td>
	<input name="ok" id="ok" type="button"  value="Ok" onClick="alertOk()"  class="for_smallbutton">
	<input name="okcancel" id="okcancel" type="button"  value="Cancel" onClick="alertOkCancel()"  class="for_smallbutton">
	   </td>
       	</tr>
         </table>
       </form>
    </body>
</html>
