<%	
	try
	{
		String path=(String)session.getAttribute("p_path");
		String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","assign_authority.xml");
	}catch(Exception e){}
%>
<html>
<head>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<link rel="stylesheet" href="../../csslib/common.css">
<script src="../js/assign_authority.js"></script>

<title>Authority Management</title>
</head>

<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form method="post" action="../../jsplib/commonSaveData.jsp" name="assign_authority" id="assign_authority">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<table >
			  <tr>
				<td >
					<label id="lbl_auth_user">User</label>
				</td>
				<td>
					<input type="text" name="auth_user" id="auth_user" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				</td>
				<td>
			        <input type="text" name="auth_username" id="auth_username" class="nmordesc_property" disabled="disabled" >
				</td>
				</tr>
				<tr>
	          		<td >
						<label id="lbl_auth_modulecode">Module</label>
					</td>
					<td>
						<input type="text" name="auth_modulecode" id="auth_modulecode" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					</td>
				<td>
					<input type="text" name="auth_modulename" id="auth_modulename" class="nmordesc_property" disabled="disabled">
				</td>
			  </tr>
				<td >
					<label id="lbl_auth_prgrptqry">Assign What</label>
				</td>
				<td>
					<select name="auth_prgrptqry" id="auth_prgrptqry" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="smallcodechar_property">
					  <option value=""></option>
					  <option value="P">Program</option>
					  <option value="R">Report</option>
					  <option value="Q">Query</option>
					  <option value="G">Role</option>					  
					</select>
				</td>
			  </tr>
			</table>
			<br>
			<table border="0px" bordercolor="#B1C3BE" align="center" id="prog" name="prog">
						<tr>
							<td> 
								<div id="authority_mst" height="350px" width="653px" ></div>
							</td>
						</tr>
						<tr>
							<td> 
								<div id="authority_mst_PagingArea" height="350px" width="653px" ></div>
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