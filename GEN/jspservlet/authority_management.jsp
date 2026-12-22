<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","authority_management.xml");
}catch(Exception e){}
%>
<html>
<head>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<link rel="stylesheet" href="../../csslib/common.css">
<script src="../js/authority_management.js"></script>

<title>Authority Management</title>
</head>

<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form method="post" action="../../jsplib/commonSaveData.jsp" name="authority_management" id="authority_management">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<table>
			  <tr>
				<td  class="for_tabledata_right">
					<label id="lbl_auth_userorgroup">Assign To</label>
				</td>
				<td>
					<select name="auth_userorgroup" id="auth_userorgroup" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
                        <option value="U" >User</option>
                        <option value="G" >Role</option>
					</select>
				</td>
				<td  class="for_tabledata_right">
					<label id="lbl_auth_usrgrpcode">User/Role</label>
				</td>
				<td>
					<input type="text" name="auth_usrgrpcode" id="auth_usrgrpcode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				</td>
				<td>
			        <input type="text" name="auth_usrgrpdesc" id="auth_usrgrpdesc" class="smallnmordesc_property" disabled="disabled" >
				</td>
				</tr>
				<tr>
	          		<td class="for_tabledata_right">
						<label id="lbl_auth_modulecode">Module</label>
					</td>
					<td>
						<input type="text" name="auth_modulecode" id="auth_modulecode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					</td>
				<td>
					<input type="text" name="auth_mdesc" id="auth_mdesc" class="largecodechar_property" disabled="disabled">
				</td>
				<td class="for_tabledata_right">
					<label id="lbl_auth_prgrptqry">Assign What</label>
				</td>
				<td>
					<select name="auth_prgrptqry" id="auth_prgrptqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					  <option value="P">Program</option>
					  <option value="R">Report</option>
					  <option value="Q">Query</option>
					  <option value="G">Role</option>					  
					</select>
					<input name="auth_entryby" type="hidden" id="auth_entryby">
					<input name="auth_entrydate" type="hidden" id="auth_entrydate">
					<input name="auth_authby" type="hidden" id="auth_authby">
					<input name="auth_authdate" type="hidden" id="auth_authdate">
					<input name="auth_entrystatus" type="hidden" id="auth_entrystatus">
					<input name="auth_sequencealert" type="hidden" id="auth_sequencealert">
					<input name="auth_entryno" type="hidden" id="auth_entryno">
					<input name="auth_comcd" type="hidden" id="auth_comcd">
					<input name="auth_curverno" type="hidden" id="auth_curverno">
				</td>
			  </tr>
			</table>
			<br>
			<table border="1px" bordercolor="#B1C3BE" align="center" id="prog" name="prog">
				<tr>
					<td>
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						<input type="checkbox" id="all_select_add" name="all_select_add"  onClick="selectAll('all_select_add','autt_add')">
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						<input type="checkbox" id="all_select_special" name="all_select_special"  onClick="selectAll('all_select_special','autt_modify')">
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						<input type="checkbox" id="all_select_delete" name="all_select_delete"  onClick="selectAll('all_select_delete','autt_delete')">
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						<input type="checkbox" id="all_select_authorize" name="all_select_authorize"  onClick="selectAll('all_select_authorize','autt_auth')">
						&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
						<input type="checkbox" id="all_select_view" name="all_select_view"  onClick="selectAll('all_select_view','autt_view')">
					</td>
				</tr>
				<tr>
					<td align="center" > 
						<div id="authority_tlr_gen" height="180px" width="930px" align="center"  bordercolor="#CCCCCC"></div>
					</td>
				</tr>
			</table>
			<table border="1px" bordercolor="#B1C3BE" align="center" id="role" name="role">
						<tr>
							<td align="center"> 
								<div id="authority_tll_gen" height="180px" width="400px" align="center"  bordercolor="#CCCCCC"></div>
							</td>
						</tr>
			</table>
		</center>
		<br>
	  <jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
			<table id="hidden_tab" name="hidden_tab">
			</table>
   </form>
</body>
</html>