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
	<script src="../js/authority_management.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Authority Management</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="authority_management" name="authority_management" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<div id="authority_management" name="authority_management" style="height:100%;width:100%" >
	<center>
			<table class="for_tabledata_right">
			  <tr>
				<td></td>
				<td><label id="lbl_auth_usrgrpcode">User Initial</label></td>
				<td><input type="text" name="auth_usrgrpcode" id="auth_usrgrpcode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></td>
				<td>
			      <div align="left">
			        <input type="text" name="auth_usrgrpdesc" id="auth_usrgrpdesc" class="smallnmordesc_property" disabled="disabled" >
		          </div></td><td><label id="lbl_auth_modulecode">Module</label></td>
				<td><input type="text" name="auth_modulecode" id="auth_modulecode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></td>
				<td>
				<input type="text" name="auth_mdesc" id="auth_mdesc" class="largecodechar_property" disabled="disabled"></td>
				<td></td>
			  </tr>
			  <tr>
				<td></td>
				<td><label id="lbl_auth_prgrptqry">Program Type</label></td>
				<td><div align="left">
				  <select name="auth_prgrptqry" id="auth_prgrptqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				      <option value="P">Program</option>
				      <option value="R">Report</option>
				      <option value="Q">Query</option>
				      <option value="S">Special</option>					  
			      </select>
			    </div></td>
				<td>
					<input name="auth_entryby" type="text" id="auth_entryby">
					<input name="auth_entrydate" type="text" id="auth_entrydate">
					<input name="auth_authby" type="text" id="auth_authby">
					<input name="auth_authdate" type="text" id="auth_authdate">
					<input name="auth_entrystatus" type="text" id="auth_entrystatus" value="A">
					<input name="auth_curverno" type="text" id="auth_curverno">
					<input name="auth_comcd" type="text" id="auth_comcd">
					<input name="auth_sequencealert" type="text" id="auth_sequencealert">
					<input name="auth_entryno" type="text" id="auth_entryno">
					<input name="auth_userorgroup" type="text" id="auth_userorgroup">
				</td>
				<td></td>
				<td></td>
				<td></td>
				<td></td>
			  </tr>
			</table>
			<br>
			<table border="1px" bordercolor="#B1C3BE" align="center">
						<tr>
							<td class="for_tabledata_right"> 
								<label id="check_all">Select All</label>
		   							<input type="checkbox"	name="all_select" id="all_select"	class="select_property"  onClick="sel_all()">		
							</td>
						</tr>
						<tr>
							<td align="center"> 
								<div id="authority_tlr_gen" height="180px" width="450px" align="center"  bordercolor="#CCCCCC"></div>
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