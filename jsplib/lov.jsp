<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
	<head>
		<title>List Of Values</title>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<!--		<link rel="stylesheet" type="text/css" href="../csslib/common.css">-->
		<link rel="stylesheet" type="text/css" href="../csslib/main.css">
		<link rel="stylesheet" type="text/css"  href="../csslib/jquery-ui.css">
		<link rel="stylesheet" type="text/css" href="../jslib/dhtmlxSuite_v44_pro/codebase/dhtmlx.css">
		<script type="text/javascript" src="../jslib/dhtmlxSuite_v44_pro/codebase/dhtmlx.js"></script>
		<script type="text/javascript" src="../jslib/jquery-1.9.1.js"></script>
		<script type="text/javascript" src="../jslib/jquery.min.js"></script>
		<script type="text/javascript" src="../jslib/jquery-ui.min.js"></script>
		<script type="text/javascript" src="../jslib/commonLibrary.js"></script>
		<script type="text/javascript" src="../jslib/keyListener.js"></script>
		<script type="text/javascript" src="../jslib/lov_record_filter.js"></script>
	</head>
	<body onLoad="aa()">
		<form name="lovform" id="lovform">
		  <table align="left">
			
			<tr align="center">
			  <td>
					<input name="ok" type="button" id="ok" value="Ok" onClick="cclose()" class="for_smallbutton"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)">
					<label>&nbsp;</label>
					<input name="cancel" type="button" id="cancel" value="Cancel" onClick="pgcancel()" class="for_smallbutton"  onFocus="doOnFieldFocusColor(this)"  onBlur="doOnFieldBlurColor(this)">
				</td>
			    <td>&nbsp;</td>
			</tr>
			<tr align="left">
				<td colspan="2">
					<div id="gridbox" style="height:350px;width:400px;"></div>				
					<div id="pagingArea"></div>				
				</td>
			</tr>
		  </table>
		</form>
	</body>
</html>
