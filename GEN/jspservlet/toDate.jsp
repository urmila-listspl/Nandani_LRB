<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<script type="text/javascript" src="../../jslib/toDatetoChar.js"></script>
<script type="text/javascript" src="../../jslib/toChar.js"></script>
<html>
   <head>
      <title>Testing Encrypt Decrypt Function</title>
      <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
   </head>
   <body>
      <form method="post" action="">
		  <input type="text" name="enc1" id="enc1">
		  <br>
		  <input type="text" name="enc2" id="enc2">
		  <br>
		  <input type="text" name="enc3" id="inc3">
		  <br>
		  <input name="encr" type="button" value="Encrypt" onClick="toDate()">
		  <input name="decr" type="button" value="Decrypt" onClick="dateTest()">
	  </form>
   </body>
</html>
