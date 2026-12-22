<%@page contentType="text/html;charset=UTF-8"%>
<%
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	request.setCharacterEncoding("UTF-8");
%>
<link rel="stylesheet" href="../csslib/common.css">
<script src="../jslib/keyListener.js"></script>
<script src="../jslib/authAlert.js"></script>
<html>
	<head>
		<title>Authorization</title>
	</head>
      <body class="form_bgcolor" onLoad="doOnLoad()">
	<form name="authAlert" id="authAlert">
		<center>
		<br>
		<table>
			<tr>
			   <td class="for_tabledata_right">
			     <label id='lbl_aus_title' style="font-size:14px"><b>Authorization</b></label>
			   </td>
			</tr>
		</table>
		<table class="for_tabledata_left" >
		<br>
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_progcode'>Program Code</label>
			   </td>
			   <td>
						<input type="text" id="aus_progcode" name="aus_progcode" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_progcode'>Program Name</label>
			   </td>
			   <td>
						<input type="text" id="aus_progname" name="aus_progname" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_trandate'>Transaction Date</label>
			   </td>
			   <td>
						<input type="text" id="aus_trandate" name="aus_trandate" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_pkval1'>Key Value 1</label>
			   </td>
			   <td>
						<input type="text" id="aus_pkval1" name="aus_pkval1" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_pkval2'>Key Value 2</label>
			   </td>
			   <td>
						<input type="text" id="aus_pkval2" name="aus_pkval2" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_pkval3'>Key Value 3</label>
			   </td>
			   <td>
						<input type="text" id="aus_pkval3" name="aus_pkval3" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td class="for_tabledata_right">
						<label id='lbl_aus_pkval4'>Key Value 4</label>
			   </td>
			   <td>
						<input type="text" id="aus_pkval4" name="aus_pkval4" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td>
						<label id='lbl_aus_pkval5'>Key Value 5</label>
			   </td>
			   <td>
						<input type="text" id="aus_pkval5" name="aus_pkval5" class="nmordesc_property" disabled>
			   </td>
			</tr>	   
			<tr>
			   <td>
						<label id='lbl_aus_status' >Entry Status</label>
				</td>
				<td>
						<select name="aus_status" id="aus_status"   value="P" onBlur="doOnFieldBlur(this)">
							<option value="P" selected="selected">Pending</option>
							<option value="A">Authorize</option>
							<option value="P">Reject</option>
						</select>
			   </td>
			</tr>	   
		</table>
		</center>
		<center>
		<table>
			<tr>
			   <td>
						<input name="ok" id="ok" type="button"  value="Ok" onClick="buttonClick()">
			   </td>
			</tr>
			<tr>
			   <td>
						<input type="hidden" name="aus_entby" id="aus_entby">
						<input type="hidden" name="aus_entdt" id="aus_entdt">
						<input type="hidden" name="aus_authby" id="aus_authby">
						<input type="hidden" name="aus_authdt" id="aus_authdt">
						<input type="hidden" name="ADMUVStr" id="ADMUVStr">
			   </td>
			</tr>
		</table>
		</center>
       </form>
    </body>
</html>
