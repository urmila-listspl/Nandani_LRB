  <%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","qrybuilddef.xml"); 
%>

<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/qrybuilddef.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Report Table Definition</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="qrybuilddef" name="qrybuilddef" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<center>
	<table>
		<!--<tr align="left" bgcolor="#CCCCCC" >&nbsp;User Details</tr>-->
		<tr>
			<td>
				<label id="lbl_dbd_drivertype">Driver Type</label>					
			</td>	
			<td>
				<select name="dbd_drivertype" id="dbd_drivertype" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					<option value="D">Default</option>
					<option value="O">Other</option>
				</select>
			</td>
			<td class="for_tabledata_right">
				<label id="lbl_dbd_driverid">Driver ID</label>					
			</td>
			<td>
				<input name="dbd_driverid" id="dbd_driverid"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			</td>
			<td class="for_tabledata_right">
				<label id="lbl_dbd_title">Driver Title</label>					
			</td>
			<td>
				<input name="dbd_title" id="dbd_title" style="width:170" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">					
			</td>
			<input type="hidden" name="dbd_database" id="dbd_database" >
			<input type="hidden" name="dbd_user" id="dbd_user" >
			<input type="hidden" name="dbd_dblink" id="dbd_dblink" >
			<input type="hidden" name="qry_usertables" id="qry_usertables" >
		</tr>
		
	<!--</table>
	<table  class="for_tabledata_left">-->
		<!--<tr align="left" bgcolor="#CCCCCC" >&nbsp;Table Information</tr>-->
		<tr>
			<td class="for_tabledata_right">
				<label id="lbl_qrybddef_tablecode">Table Code</label>					
			</td>
			<td>
				<input name="qrybddef_tablecode" id="qrybddef_tablecode" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			</td>
			<td>
				<label id="lbl_qrybddef_tablename">Table Name</label>		
			</td>
			<td>
				<input name="qrybddef_tablename" id="qrybddef_tablename" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		<tr>
			<td>
			 	<label id="lbl_qrybddef_aliastablename">Table Alias</label>		
			</td>
			<td>
				<input name="qrybddef_aliastablename" id="qrybddef_aliastablename"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
			</td>
			<td>
			 	<label id="lbl_qrybddef_tabletype">Table Type</label>		
			</td>
			<td>
				<select name="qrybddef_tabletype" id="qrybddef_tabletype" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">
					<option value="T">Table</option>
					<option value="Q">View</option>
					<option value="V">View</option>
				</select>					
			</td>
			<input type="hidden" name="qrybddef_dbdriver" id="qrybddef_dbdriver" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">					
		</tr>
		<tr>
			<td colspan="6" align="center"><input type="button" value="Show Columns"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showvalue()"/>
			</td>
		</tr>
	</table>
		
		<%--<tr>
		<td>
			<input type="hidden" name="sdc_entby" id="sdc_entby">
			<input type="hidden" name="sdc_entdt" id="sdc_entdt">
			<input type="hidden" name="sdc_authby" id="sdc_authby">
			<input type="hidden" name="sdc_authdt" id="sdc_authdt">
			<input type="hidden" name="sdc_status" id="sdc_status" value="A">
		</td>	
		</tr>--%>
	<table>
		<tr>
			<td>
				<div id="qurybuilddeftlr" name="qurybuilddeftlr"  width="800" height="400" bordercolor="#CCCCCC">
				</div>
				<div id="qurybuilddeftlr_PagingArea" name="qurybuilddeftlr_PagingArea" ></div>
			</td>
		</tr>
	</table>
	
	</center>
		
	<input type="hidden" id="qrybddef_entby" name="qrybddef_entby" value="<%=session.getAttribute("p_user_name")%>"/>
	<input type="hidden" id="qrybddef_entdt" name="qrybddef_entdt" value="<%=session.getAttribute("p_login_date")%>"/>
	<input type="hidden" id="qrybddef_enttdt" name="qrybddef_enttdt" value="<%=session.getAttribute("p_login_date")%>"/>	
		
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>
	
	</form>
</body>
</html>