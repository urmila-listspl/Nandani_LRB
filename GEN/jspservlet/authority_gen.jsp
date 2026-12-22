<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">

<link rel="stylesheet" href="../../csslib/common.css">
<link rel="stylesheet" href="../../../csslib/dhtmlXGrid.css">

<script src="../../../jslib/grid/dhtmlXGrid.js"></script>
<script src="../../../jslib/grid/dhtmlXCommon.js"></script>
<script src="../../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../js/virtualrouting.js"></script>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Authority Management </title>
	</head>
	<body class="form_bgcolor" onLoad="doOnLoad()">
		<form method="post" action="">
		<center>
		<div>
			<table class="form_headerandfooter_bgclr" border="1px" cellpadding="1" cellspacing="0">
				<tr>
					<td width="10%" class="for_tabledata_left"><img name="companylogo" src="imgs1/javalogo.gif" width="35" height="35" alt="Company Logo"></td>
					<td width="80%" class="for_tabledata_center">Authority Management </td>
					<td width="10%" class="for_tabledata_center"></td>
				</tr>
				<tr>
					<td colspan="3">
						<label>Entry By</label>
						<input name="entryby" type="text" id="entryby" class="nmordesc_property">
						<label>Date</label>
						<input name="entrydate" type="text" id="entrydate" class="smallcodechar_property" >
						<label>Authorize By</label>
						<input name="authby" type="text" id="authby" class="nmordesc_property">
						<label>Date</label>
						<input name="authdate" type="text" id="authdate" class="smallcodechar_property" >
					</td> 
				</tr>
			</table>
			</div>
			<table class="for_tabledata_right">
				<tr>
					<td><label id="entryno">Entry Number</label></td>
					<td class="for_tabledata_left">
						<select name="auth_entryno" id="auth_entryno" class="codenumber_property">
						</select>
					</td>
				</tr>
				<tr>
					<td><label id="usergroup">User Or Group</label></td>
					<td class="for_tabledata_left">
						<select name="auth_userorgroup" id="auth_userorgroup" class="smallcodechar_property">
						</select>
					</td>
				</tr>
				<tr>
					<td><label id="code">User Group Code</label></td>
					<td class="for_tabledata_left">
						<select name="auth_usrgrpcode" id="auth_usrgrpcode" class="largecodechar_property">
						</select>
					</td>
					<td class="for_tabledata_left"><input name="userdesc" type="text" class="nmordesc_property" id="userdesc"></td>
				</tr>
				<tr>
					<td><label id="usergroup">Program/Report/Query/Special Authority </label></td>
					<td class="for_tabledata_left">
						<select name="auth_prgrptqry" id="auth_prgrptqry" class="smallcodechar_property">
						</select>
					</td>
				</tr>
			</table>
			<div id='gridbox' width="600px" height="100px"></div>
		</center>
			<div class="form_headerandfooter_bgclr" align="right">
			<table>
				<tr>
					<td class="for_tabledata_right">
						<input type="button" name="Delete Row" value="Delete Row"  class="for_button" width="100px" accesskey="D">
						<input type="button" name="Insert Before" value="Insert Before"  class="for_button" width="100px" accesskey="I">
						<input type="button" name="First" value="First"  class="for_button" accesskey="F">
						<input type="button" name="Privious" value="Privious"  class="for_button" accesskey="P">
						<input type="button" name="Next" value="Next"  class="for_button" accesskey="N">
						<input type="button" name="Last" value="Last"  class="for_button" accesskey="L">
						<input type="button" name="Authorize" value="Authorize"  class="for_button" accesskey="A">
						<input type="button" name="Validate Form" value="Validate Form"  class="for_button" width="100px" accesskey="V">
						<input name="Save" type="button" value="Save" class="for_button">
						<input name="Reset" type="reset" value="Reset" class="for_button" >
						<input name="Return" type="button" value="Return" class="for_button">
					</td>
				</tr>
			</table>
			</div>
		</form>
	</body>
</html>