<%@page contentType="text/html" pageEncoding="UTF-8"%>

<%	
	String path=(String)session.getAttribute("p_path");
	System.out.println("Path:-"+path);
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","dbdrivers.xml"); 
%>
<html>
<head>
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Database Drivers</title>
	<script src="../js/dbdrivers.js"></script>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="dbdrivers" name="dbdrivers" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<!--<input type="hidden" id="userentryby" name="userentryby"/>-->
	<center>
	<table>
		<tr>
			<td align="right">
				<label id="lbl_dbd_drivertype">Driver Type&nbsp;&nbsp;</label>	
			</td>
			<td>			
				<select name="dbd_drivertype" id="dbd_drivertype" class="smallnmordesc_property" onFocus="doOnFieldFocus(this)" style="width:250" onBlur="doOnFieldBlur(this)">
					<option value="D">Default</option>
					<option value="O">Other</option>
				</select>
			</td>
		</tr>
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		<tr>					
			<td align="right">
				<label id="lbl_dbd_driverid">Driver ID&nbsp;&nbsp;</label>
			</td>
			<td>		
				<input name="dbd_driverid" id="dbd_driverid"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" style="width:250" onBlur="doOnFieldBlur(this)">			
			</td>
		</tr>
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		<tr>
			<td align="right">
				<label id="lbl_dbd_title">Title&nbsp;&nbsp;</label>	
			</td>
			<td>
				<input name="dbd_title" id="dbd_title"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" style="width:250" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_dbd_dblink">Database Link&nbsp;&nbsp;</label>	
			</td>
			<td>
				<input type="text" name="dbd_dblink" id="dbd_dblink" class="largecodechar_property" style="width:250" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			</td>
			<td align="center">
				&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type="button" id="link_create" name="link_create" style="width:200" value="Create Database Link" onClick="createDBLink()" />
			</td>
		</tr>
		
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		
		<tr>
			<td align="right">
				<label id="lbl_dbd_user">Database User&nbsp;&nbsp;</label>	
			</td>
			<td>
				<input type="text" name="dbd_user" id="dbd_user" class="largecodechar_property" onFocus="doOnFieldFocus(this)" style="width:250" onBlur="doOnFieldBlur(this)">
			</td>
		</tr>
		
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		
		<tr>
			<td align="left">&nbsp;</td>
			<td align="center">
				<input type="button" id="tst_driver" name="tst_driver" value="Test Driver" style="width:250" onClick="testDriver()" />
			</td>
		</tr>
		
		<input type="hidden" id="dbd_entby" name="dbd_entby" value="<%=session.getAttribute("p_user_name")%>"/>
		<input type="hidden" id="dbd_entdt" name="dbd_entdt" value="<%=session.getAttribute("p_login_date")%>"/>
		<input type="hidden" id="dbd_enttdt" name="dbd_enttdt" value="<%=session.getAttribute("p_login_date")%>"/>	

		
		
	</table>
	<!--<table>
		<tr>
			<td>
				<input type="button" value="Execute Query"  id="showdata"  name="showdata" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="showvalue()"/>
			</td>
		</tr>
	</table>-->
	</center>
	
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>