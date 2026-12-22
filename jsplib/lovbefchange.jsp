<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">
<link rel="stylesheet" href="../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../csslib/common.css">

<script  src="../jslib/grid/dhtmlXCommon.js"></script>
<script  src="../jslib/grid/dhtmlXGrid.js"></script>
<script  src="../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../jslib/commonLibrary.js"></script>
<script src="../jslib/lov_record.js"></script>
<script src="../jslib/keyListener.js"></script>

<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>List Of Values</title>
	</head>
	<body class="lov_width" onLoad="aa()">
		<form name="lovform" id="lovform" ><!--method="" action=""-->
		  <table align="left" width="400px">
			<tr align="center">
				<td width="405"><!--div align="right">Find : </div--><label id="lblFind">Find : </label>
					<input name="txt_find" type="text"  value="%" id="txt_find" class="largecodechar_property"
					 style="text-transform:uppercase">
					<label>&nbsp;</label>
					<input name="but_find" type="button" id="but_find" value="Find" class="for_smallbutton" onClick="find_value()"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)">				</td>
			    <td width="566">&nbsp;</td>
			</tr>
			<tr align="center">
			  <td>
					<input name="ok" type="button" id="ok" value="ok" onClick="cclose()" class="for_smallbutton"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)">
					<label>&nbsp;</label>
					<input name="cancel" type="button" id="cancel" value="Cancel" onClick="pgcancel()" class="for_smallbutton"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)"></td>
			    <td>&nbsp;</td>
			</tr>
			<tr align="left">
				<td colspan="2">
					<div id="gridbox" height="500px" width="400px" style="height:350px;width:350px;"></div>				</td>
			</tr>
		  </table>
		</form>
	</body>
</html>
