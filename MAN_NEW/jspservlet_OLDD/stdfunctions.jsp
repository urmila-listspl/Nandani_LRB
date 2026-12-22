  <%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","stdfunctions.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/stdfunctions.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Standard Variables And Functions</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="stdfunctions" name="stdfunctions" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	
	<input type="hidden" id="userentryby" name="userentryby"/>
	<center>
	<table>
		<tr>
			<td align="center">
				<label id="lbl_sf_type">Functions/Variables :</label>	
			</td>
			<td>			
				<select name="sf_type" id="sf_type" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
					<option value="U">User Defined Functions</option>
					<option value="D">Database Functions</option>
					<option value="V">Standard Variables</option>
				</select>
			</td>
		</tr>
		
		<!--<tr>
			<td align="left">&nbsp;</td>
		</tr>-->
		
		<tr>					
			<td align="right">
				<label id="lbl_sf_funcname">Name</label>
			</td>
			<td>		
				<input name="sf_funcname" id="sf_funcname"  class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">			
			</td>
		</tr>
		<tr>					
			<td align="right">
				<label id="lbl_sf_dbdriver">Driver ID</label>	
			</td>
			<td>		
				<input name="sf_dbdriver" id="sf_dbdriver"  onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				<input name="dbd_title" id="dbd_title" style="width:170" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled">		
			</td>
		</tr>
		<tr>
			<td align="right"><label id="lbl_sf_descr">Description</label></td>
			<td><textarea name="sf_descr" id="sf_descr" rows="2" cols="62" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea></td>
			
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_sf_curstatus">Status</label>	
			</td>
			<td>
				<select name="sf_curstatus" id="sf_curstatus" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >
					<option value="R">Running</option>
					<option value="D">Discontinued</option>
				</select>
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_sf_arguments">Arguments</label>	
			</td>
			<td>
				<textarea name="sf_arguments" id="sf_arguments" rows="4" cols="62" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_sf_argumets">Details</label>	
			</td>
			<td>
				<textarea name="sf_details" id="sf_details" rows="8" cols="100" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>
				
			</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_sf_usage">Usage</label>	
			</td>
			<td>
				<textarea name="sf_usage" id="sf_usage" rows="8" cols="100" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)"></textarea>
				
			</td>
		</tr>
		
		<tr>
		 &nbsp;
		 </tr>
		 
		 <tr>
		 &nbsp;
		 </tr>
		
	</table>
	<!--<table>
		<tr>
			<td>
				<input type="button" value="Execute Query"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showvalue()"/>
			</td>
		</tr>
	</table>-->
	</center>
	
	<input type="hidden" id="sf_entby" name="sf_entby" value="<%=session.getAttribute("p_user_name")%>"/>
	<input type="hidden" id="sf_entdt" name="sf_entdt" value="<%=session.getAttribute("p_login_date")%>"/>
	<input type="hidden" id="sf_enttdt" name="sf_enttdt" value="<%=session.getAttribute("p_login_date")%>"/>
	
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>