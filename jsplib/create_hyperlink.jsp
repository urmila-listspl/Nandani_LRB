<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">

<link rel="stylesheet" href="../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../csslib/common.css">
<link rel="stylesheet" href="../csslib/file.css">

<script  src="../jslib/grid/dhtmlXCommon.js"></script>
<script  src="../jslib/grid/dhtmlXGrid.js"></script>
<script  src="../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../jslib/create_link.js"></script>
<script src="../jslib/keyListener.js"></script>

<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Create Document Link</title>
	</head>
	<body class="form_bgcolor" onLoad="doonloadfun()">
		<form name="frmcrtlink" id="frmcrtlink">
		  <table align="left" >
			  <br>
			<tr>
				<td class="for_tabledata_left">
				<label id="lbl_crtlink">Document Link Name</label>
				  <input type="text" name="crtlink" id="crtlink" class="smallcodechar_property" >
				<label id="lbl_crtlinkpath">Path</label>
				  <input type="file" name="browse" id="browse" value="Browse" class="for_verylargebutton">
				</td>
			</tr>
			<tr align="center">
				<td>
					<input type="button" name="ok"  id="ok" value="Ok" onClick="cclose()" class="for_smallbutton">
				</td>
			</tr>
		  </table>
		</form>
	</body>
</html>
