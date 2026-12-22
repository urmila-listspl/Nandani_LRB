<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","user_mst_frm.xml");
}catch(Exception e){}
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<link rel="stylesheet" href="../../csslib/common.css">
	<script src="../js/user_mst_frm.js"></script>

<title>User Entry</title>
</head>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form name="user_mst_frm" id="user_mst_frm" method="post" action="../../jsplib/commonSaveData.jsp">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<center>
		<table name="user_mst" id="user_mst" class="for_tabledata_right">
					<tr>
						<td>
							<label id="lbl_usm_code">Code</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_code" id="usm_code" type="text" class="largecodechar_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_name">Name</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_name" id="usm_name" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_password">Password</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_password" id="usm_password" type="password" class="largecodechar_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_address">Address</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_address" id="usm_address" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_city">City</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_city" id="usm_city" type="text" class="largecodechar_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
							<input name="usm_cityname" id="usm_cityname" type="text" class="nmordesc_property" disabled>
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_mobile">Contact Number</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_mobile" id="usm_mobile" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_emailid">EmailID</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_emailid" id="usm_emailid" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_usm_dpt">Department</label>
						</td>
						<td class="for_tabledata_left">
							<input name="usm_dept" id="usm_dept" type="text" class="largecodechar_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
							<input name="usm_deptname" id="usm_deptname" type="text" class="nmordesc_property" disabled>
						</td>
					</tr>
					<tr>
						<td>
							<input name="usm_entryby" id="usm_entryby" type="hidden">
							<input name="usm_entrydate" id="usm_entrydate" type="hidden">
						</td>
					</tr>
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>
