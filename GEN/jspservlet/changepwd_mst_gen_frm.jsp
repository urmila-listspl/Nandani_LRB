<%	
	try
	{
		String path=(String)session.getAttribute("p_path");
		String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","changepwd_mst_gen_frm.xml");
	}catch(Exception e){}
%>
<html>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>

<script language="javascript" src="../../jslib/commonLibrary.js"></script>
<script src="../js/changepwd_mst_gen_frm.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script src="../../menu/Resource/js/stmenu.js"></script>

	
<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Change Password</title>
	</head>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form method="post" action="../../jsplib/commonSaveData.jsp" name="changepwd_mst_gen_frm" id="changepwd_mst_gen_frm">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<table  >
				
				<tr>
					<td><label id="lbl_usm_code">User Code</label></td>
					<td class="for_tabledata_left"><input name="usm_code" type="text" class="largecodechar_property" id="usm_code" disabled="disabled" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>
				<tr>
					<td><label id="lbl_old_password">Old Password</label></td>
					<td class="for_tabledata_left"><input name="old_password" type="password" class="largecodechar_property" id="old_password" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>
				<tr>
					<td><label id="lbl_dummy_password">New Password </label></td>
					<td class="for_tabledata_left"><input name="dummy_password" type="password" id="dummy_password" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
					<td class="for_tabledata_left"><input name="usm_password" type="hidden" id="usm_password" class="largecodechar_property"></td>
				</tr>
				<tr>
					<td><label id="lbl_reenterpass">Re-Enter Password</label></td>
					<td class="for_tabledata_left"><input name="reenterpass"  type="password" id="reenterpass" class="largecodechar_property" onBlur="doOnFieldBlur(this)" onFocus="doOnFieldFocus(this)"></td>
				</tr>
				
				<tr>
				<td><input type="hidden" id="usm_initials" name="usm_initials">
				<input type="hidden" id="usm_loginuser" name="usm_loginuser" value="<%=session.getAttribute("p_user_name")%>">
				<input type="hidden" id="usm_entryby" name="usm_entryby"></td>
				<td><input type="hidden" id="usm_entrydate" name="usm_entrydate"></td>	
				<td><input type="hidden" id="usm_authby" name="usm_authby"></td>
				<td width="17"><input type="hidden" id="usm_authdate" name="usm_authdate"></td>
				<td width="17"><input type="hidden" id="usm_entrystatus" name="usm_entrystatus"></td>
				</tr>
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>